#!/bin/zsh
set -eu
cd "${0:A:h}"
py=/Library/Frameworks/Python.framework/Versions/3.14/bin/python3
label=local.headphone-route
dir="$HOME/Library/Application Support/$label"
plist="$HOME/Library/LaunchAgents/$label.plist"
domain=gui/$(id -u)
mkdir -p "$dir" "$HOME/Library/LaunchAgents"
install -m 600 route.py "$dir/route.py"
"$py" -I "$dir/route.py" --check | tee "$dir/check.log"
grep -Eq 'target [0-9]+' "$dir/check.log"
cat > "$plist" <<EOF
<plist version="1.0"><dict>
<key>Label</key><string>$label</string>
<key>ProgramArguments</key><array><string>$py</string><string>-I</string><string>$dir/route.py</string></array>
<key>KeepAlive</key><true/>
<key>StandardErrorPath</key><string>$dir/error.log</string>
<key>StandardOutPath</key><string>$dir/events.log</string>
</dict></plist>
EOF
plutil -lint "$plist"
launchctl bootout "$domain/$label" 2>/dev/null || true
launchctl bootstrap "$domain" "$plist"
sleep 2
launchctl print "$domain/$label" | head -12
cat "$dir/error.log"

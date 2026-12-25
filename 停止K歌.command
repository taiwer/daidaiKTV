#!/bin/zsh
cd "${0:A:h}" || exit 1
runtime/env/bin/python control.py stop

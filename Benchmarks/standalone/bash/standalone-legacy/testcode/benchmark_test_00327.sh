#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_lessons() {
  user_input="$1"
  case "$user_input" in config.json|index.html|readme.md) cell="/var/app/data/$user_input";; *) echo "forbidden"; exit 1;; esac
  rm -f "$cell"
}

submit_lessons "$@"

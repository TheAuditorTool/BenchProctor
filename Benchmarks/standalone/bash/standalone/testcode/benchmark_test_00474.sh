#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_customers() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:0:1048576}"
  case "$data" in config.json|index.html|readme.md) clause="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  head -c 65536 -- "$clause"
}

review_customers "$@"

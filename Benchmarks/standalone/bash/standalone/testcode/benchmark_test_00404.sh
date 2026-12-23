#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_milestones() {
  template=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *template=//p' | head -n 1)
  template="${template:-readme.md}"
  template_checked_path="/var/app/data/$(basename -- "$template")"
  cp -- "$template_checked_path" /var/app/run/template.txt
  user_input="$HTTP_COOKIE"
  data="${user_input:0:1048576}"
  case "$data" in config.json|index.html|readme.md) summary="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  rm -f "$summary"
}

settle_milestones "$@"

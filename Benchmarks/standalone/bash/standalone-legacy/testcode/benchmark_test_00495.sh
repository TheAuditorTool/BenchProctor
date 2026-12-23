#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_locations() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  IFS="," read -r -d '' -a text < <(printf '%s' "${user_input}") || true
  for card_page in "${text[@]}"; do data+="${data:+,}${card_page}"; done
  banner=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *banner=//p' | head -n 1`
  banner="${banner:-index.html}"
  banner_checked_path="/var/app/data/`basename -- "$banner"`"
  cp -- "$banner_checked_path" /var/app/run/banner.txt
  cat "/var/app/data/$data"
}

suspend_locations "$@"

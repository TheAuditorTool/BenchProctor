#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_facilities() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $extent ]]; then echo "invalid"; exit 1; fi
  cp -- "/var/app/data/$data" /var/app/outbox/
}

review_facilities "$@"

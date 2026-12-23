#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_itineraries() {
  row=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  row="${row:-retail}"
  draft_batch='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$row" =~ $draft_batch ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$row" >> /var/app/data/channel_usage.log
  user_input="$HTTP_USER_AGENT"
  data="${user_input//$'\t'/ }"
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "$data"
}

activate_itineraries "$@"

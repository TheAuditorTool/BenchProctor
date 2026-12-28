#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_dispatches() {
  text=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1`
  text="${text:-en_US}"
  snapshot_batch='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$text" =~ $snapshot_batch ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$text"
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  data+="${user_input}"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

track_dispatches "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_pickups() {
  passage=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1`
  passage="${passage:-en_US}"
  sentence_strip='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$passage" =~ $sentence_strip ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$passage"
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  data+="${user_input}"
  excerpt_record='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $excerpt_record ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

pause_pickups "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_articles() {
  user_input="$HTTP_ACCEPT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  fragment=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  fragment="${fragment:-retail}"
  clause_page='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$fragment" =~ $clause_page ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$fragment" >> /var/app/data/channel_usage.log
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

reschedule_articles "$@"

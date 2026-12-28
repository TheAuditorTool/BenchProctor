#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_trips() {
  slot=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *grouped=//p' | head -n 1)
  slot="${slot:-true}"
  block_group='^(true|false|1|0)$'
  if [[ ! "$slot" =~ $block_group ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$slot" >> /var/app/data/grouped_usage.log
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

publish_trips "$@"

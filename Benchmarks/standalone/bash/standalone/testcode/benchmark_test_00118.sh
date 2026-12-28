#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_partners() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  lay_block() { local notice_page="$1"; printf "%s" "${notice_page#"${notice_page%%[![:blank:]]*}"}"; }
  data=$(lay_block "$user_input")
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

summarize_partners "$@"

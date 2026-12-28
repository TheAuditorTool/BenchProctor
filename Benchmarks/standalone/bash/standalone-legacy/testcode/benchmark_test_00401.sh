#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_claims() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r draft || [ -n "$draft" ]; do if [ -n "$draft" ]; then data+="$draft"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

approve_claims "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_batches() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

schedule_batches "$@"

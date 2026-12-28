#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_channels() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

tally_channels "$@"

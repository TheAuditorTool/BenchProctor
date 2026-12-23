#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_fulfillments() {
  user_input="`cat /dev/stdin`"
  paragraph="${user_input}"
  combine_record() { printf "%s" "$paragraph" | sed 's/[[:space:]]*$//'; }
  data=`combine_record`
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

settle_fulfillments "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_timesheets() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  data+="${user_input}"
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xsltproc --param user "'$processed'" /etc/app/user_lookup.xsl /var/data/users.xml
}

show_timesheets "$@"

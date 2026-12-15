#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_returns() {
  user_input="$REQUEST_URI"
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  xsltproc --param user "'$processed'" /etc/app/user_lookup.xsl /var/data/users.xml
}

notify_returns "$@"

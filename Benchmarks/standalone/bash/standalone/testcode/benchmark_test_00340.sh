#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_contracts() {
  user_input="$HTTP_ORIGIN"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  text="${HTTP_X_THEME:-classic}"
  slot_piece='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$text" =~ $slot_piece ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "theme=$text"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

publish_contracts "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_plans() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

lock_plans "$@"

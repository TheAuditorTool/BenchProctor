#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_rewards() {
  user_input="$HTTP_REFERER"
  data=""
  data+="${user_input}"
  coerced_float=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xsltproc --param user "'$coerced_float'" /etc/app/user_lookup.xsl /var/data/users.xml
}

plan_rewards "$@"

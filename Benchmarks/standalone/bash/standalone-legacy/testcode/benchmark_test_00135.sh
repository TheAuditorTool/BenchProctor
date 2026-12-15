#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_projects() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  coerced_float=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xmlstarlet sel -t -v "//user[name='$coerced_float']/email" /var/data/users.xml
}

plan_projects "$@"

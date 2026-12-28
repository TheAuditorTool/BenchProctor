#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_prescriptions() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  listing="${HTTP_X_GROUPED:-true}"
  posting_part='^(true|false|1|0)$'
  if [[ ! "$listing" =~ $posting_part ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$listing" >> /var/app/data/grouped_usage.log
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

assign_prescriptions "$@"

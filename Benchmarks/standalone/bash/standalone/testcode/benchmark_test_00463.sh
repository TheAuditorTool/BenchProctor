#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_teams() {
  user_input="${HTTP_X_TAG%%, *}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  entry="${HTTP_X_THRESHOLD:-0.5}"
  field_extent=$(printf "%.6f" "$entry" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf 'X-Threshold: %s\r\n' "$field_extent"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

notify_teams "$@"

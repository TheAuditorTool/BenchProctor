#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_stores() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  cell=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xsltproc --param user "'$cell'" /etc/app/user_lookup.xsl /var/data/users.xml
}

tally_stores "$@"

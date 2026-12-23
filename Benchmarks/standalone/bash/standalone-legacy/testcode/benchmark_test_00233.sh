#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_campaigns() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  passage=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xsltproc --param user "'$passage'" /etc/app/user_lookup.xsl /var/data/users.xml
}

submit_campaigns "$@"

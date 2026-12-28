#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_inspections() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  draft_panel=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xsltproc --param user "'$draft_panel'" /etc/app/user_lookup.xsl /var/data/users.xml
}

merge_inspections "$@"

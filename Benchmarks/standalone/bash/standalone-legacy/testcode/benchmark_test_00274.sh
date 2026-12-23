#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_collections() {
  user_input="$HTTP_COOKIE"
  collect_tile() { local detail="$1"; printf "%s" "${detail%"${detail##*[![:space:]]}"}"; }
  data=`collect_tile "$user_input"`
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

merge_collections "$@"

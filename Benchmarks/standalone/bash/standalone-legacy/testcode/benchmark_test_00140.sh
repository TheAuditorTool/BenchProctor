#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_drivers() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xsltproc --param user "'$processed'" /etc/app/user_lookup.xsl /var/data/users.xml
}

pin_drivers "$@"

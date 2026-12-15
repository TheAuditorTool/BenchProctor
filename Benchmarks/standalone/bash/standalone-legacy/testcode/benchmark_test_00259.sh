#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_credits() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

pause_credits "$@"

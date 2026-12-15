#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_periods() {
  user_input="$HTTP_X_FORWARDED_HOST"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

transfer_periods "$@"

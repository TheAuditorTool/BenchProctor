#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_menus() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

reassign_menus "$@"

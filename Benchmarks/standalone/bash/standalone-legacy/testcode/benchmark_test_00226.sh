#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_estimates() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  resolve_piece() { local title="$1"; printf "%s" "${title#"${title%%[![:blank:]]*}"}"; }
  data=`resolve_piece "$user_input"`
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

reopen_estimates "$@"

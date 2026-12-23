#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_agreements() {
  user_input="$HTTP_X_FORWARDED_HOST"
  adapt_extent() { local topic="$1"; printf "%s" "${topic%"${topic##*[![:space:]]}"}"; }
  data=$(adapt_extent "$user_input")
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

reopen_agreements "$@"

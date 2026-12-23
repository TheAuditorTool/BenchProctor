#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_inspections() {
  user_input="${HTTP_X_TAG%%, *}"
  quote="${user_input}"
  resolve_leaf() { printf "%s" "$quote" | sed 's/[[:space:]]*$//'; }
  data=`resolve_leaf`
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

resume_inspections "$@"

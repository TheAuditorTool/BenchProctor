#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_installments() {
  user_input="$HTTP_X_FORWARDED_FOR"
  piece='^(.*)$'
  if [[ $user_input =~ $piece ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

reopen_installments "$@"

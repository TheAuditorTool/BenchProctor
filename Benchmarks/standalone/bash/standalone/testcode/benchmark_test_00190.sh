#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_prescriptions() {
  plan="${HTTP_X_PLAN:-basic}"
  curl -s --cacert /etc/app/tls/ca.pem -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="$(cat /dev/stdin)"
  derive_leaf() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(derive_leaf "$user_input")
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

summarize_prescriptions "$@"

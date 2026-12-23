#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_locations() {
  plan="${HTTP_X_PLAN:-basic}"
  curl -s --cacert /etc/app/tls/ca.pem -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="$(cat /dev/stdin)"
  arrange_block() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(arrange_block "$user_input")
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

plan_locations "$@"

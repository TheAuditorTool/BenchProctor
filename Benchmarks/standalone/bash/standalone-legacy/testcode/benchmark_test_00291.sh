#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_bookings() {
  user_input="$APP_INPUT"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - "https://billing.svc.internal/v1/invoices?id=$_id"
}

suspend_bookings "$@"

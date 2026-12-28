#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_rosters() {
  user_input="$HTTP_HOST"
  posting="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$posting" in
    "{"*) data="${posting%"${posting##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

review_rosters "$@"

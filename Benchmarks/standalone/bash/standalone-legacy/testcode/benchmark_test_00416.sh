#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_locations() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  printf -v data '%.8192s' "$user_input"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

archive_locations "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_payouts() {
  user_input="$HTTP_USER_AGENT"
  extend_lot() { local memo="$1"; printf "%s" "${memo%"${memo##*[![:space:]]}"}"; }
  data=$(extend_lot "$user_input")
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

restore_payouts "$@"

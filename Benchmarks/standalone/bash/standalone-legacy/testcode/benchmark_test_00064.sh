#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_appointments() {
  user_input="$HTTP_ORIGIN"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  curl -s --capath /etc/app/tls/certs "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

list_appointments "$@"

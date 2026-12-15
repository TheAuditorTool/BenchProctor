#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_articles() {
  user_input="$HTTP_ORIGIN"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  curl -s --capath /etc/app/tls/certs "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

duplicate_articles "$@"

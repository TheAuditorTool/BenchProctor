#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_trips() {
  country="${HTTP_X_COUNTRY:-SE}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "country=$country" -o /var/app/run/geo.json https://geo.svc.internal/v1/current
  user_input="$HTTP_X_CUSTOM_HEADER"
  curl -s --capath /etc/app/tls/certs "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$user_input"
}

archive_trips "$@"

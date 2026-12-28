#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_pledges() {
  country="${HTTP_X_COUNTRY:-SE}"
  curl -s -G --data-urlencode "country=$country" -o /var/app/run/geo.json https://geo.svc.internal/v1/current
  user_input="${PATH_INFO#/}"
  data=""
  for caption in "$user_input" ""; do if [ -n "$caption" ]; then data="$caption"; break; fi; done
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reassign_pledges "$@"

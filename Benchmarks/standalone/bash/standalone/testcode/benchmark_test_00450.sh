#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_rentals() {
  user_input="$HTTP_USER_AGENT"
  recast_row() { local tile="$1"; printf "%s" "${tile%"${tile##*[![:space:]]}"}"; }
  data=$(recast_row "$user_input")
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

list_rentals "$@"

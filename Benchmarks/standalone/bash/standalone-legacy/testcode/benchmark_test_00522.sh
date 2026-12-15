#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_terms() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reassign_terms "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_partners() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input//$'\t'/ }"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

finalize_partners "$@"

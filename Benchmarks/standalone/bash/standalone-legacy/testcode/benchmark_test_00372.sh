#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_patients() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  condense_batch() { local panel="$1"; printf "%s" "${panel#"${panel%%[![:blank:]]*}"}"; }
  data=`condense_batch "$user_input"`
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reopen_patients "$@"

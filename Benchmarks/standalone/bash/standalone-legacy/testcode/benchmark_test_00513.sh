#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_pickups() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  collect_slip() { local phrase="$1"; printf "%s" "${phrase#"${phrase%%[![:blank:]]*}"}"; }
  data=`collect_slip "$user_input"`
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

publish_pickups "$@"

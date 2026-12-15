#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_menus() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

resume_menus "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_tasks() {
  user_input="$HTTP_ACCEPT"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

archive_tasks "$@"

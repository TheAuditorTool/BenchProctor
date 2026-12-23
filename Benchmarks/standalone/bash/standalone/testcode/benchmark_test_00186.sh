#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_pledges() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:-default}"
  template="${HTTP_X_TEMPLATE:-readme.md}"
  case "$template" in config.json|index.html|readme.md) template_checked_path="/var/app/data/$template";; *) echo "forbidden"; exit 1;; esac
  cp -- "$template_checked_path" /var/app/run/template.txt
  echo "data" > "/var/uploads/$data"
}

reconcile_pledges "$@"

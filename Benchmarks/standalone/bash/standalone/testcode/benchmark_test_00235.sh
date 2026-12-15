#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_articles() {
  user_input="${HTTP_X_TAG%%, *}"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "$processed" "active" | paste -sd, - >> /var/data/output.csv
}

estimate_articles "$@"

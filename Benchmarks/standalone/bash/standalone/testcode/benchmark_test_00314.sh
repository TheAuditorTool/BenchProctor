#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_subscriptions() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=""
  data+="${user_input}"
  echo "$data,data,row" >> /var/data/output.csv
}

estimate_subscriptions "$@"

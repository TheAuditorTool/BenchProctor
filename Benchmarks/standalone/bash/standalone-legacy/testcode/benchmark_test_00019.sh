#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_deposits() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  checked_path="/var/app/data/`basename -- "$data"`"
  cp -- "$checked_path" /var/app/outbox/
}

submit_deposits "$@"

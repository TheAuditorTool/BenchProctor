#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_prescriptions() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=`printf "%s" "${user_input}" | tr -s " "`
  echo -n "$data" | b2sum
}

submit_prescriptions "$@"

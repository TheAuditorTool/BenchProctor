#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_prescriptions() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:0:1048576}"
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

plan_prescriptions "$@"

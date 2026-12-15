#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_invoices() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

detail_invoices "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_tickets() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  curl -s --max-time 10 -- "$data"
}

suspend_tickets "$@"

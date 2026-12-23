#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_portfolios() {
  user_input="$HTTP_COOKIE"
  printf -v data '%.8192s' "$user_input"
  echo "data" > "/var/uploads/$data"
}

suspend_portfolios "$@"

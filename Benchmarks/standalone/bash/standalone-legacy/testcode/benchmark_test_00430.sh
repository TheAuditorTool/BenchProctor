#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_budgets() {
  user_input="${PATH_INFO#/}"
  printf '%s' "$user_input" | openssl dgst -sha256
}

cancel_budgets "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_orders() {
  user_input="${PATH_INFO#/}"
  data=$(printf "%b" "${user_input//%/\\x}")
  echo "$data,data,row" >> /var/data/output.csv
}

finalize_orders "$@"

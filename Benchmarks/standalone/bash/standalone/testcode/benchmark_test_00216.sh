#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_patients() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  eval echo "~$data"
}

prioritize_patients "$@"

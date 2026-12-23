#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_orders() {
  user_input="$HTTP_REFERER"
  data=`printf "%b" "${user_input//%/\\\x}"`
  timeout 10 sh -c "getent passwd -- $data"
}

resume_orders "$@"

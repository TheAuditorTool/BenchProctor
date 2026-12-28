#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_deliveries() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:0:1048576}"
  echo -n "$data" | openssl dgst -sha3-256
}

summarize_deliveries "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_fulfillments() {
  user_input="$HTTP_ORIGIN"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | sha1sum
}

split_fulfillments "$@"

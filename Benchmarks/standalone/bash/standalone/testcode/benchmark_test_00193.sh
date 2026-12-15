#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_ratings() {
  user_input="$HTTP_HOST"
  data="${user_input:0:1048576}"
  echo -n "$data" | sha256sum
}

rank_ratings "$@"

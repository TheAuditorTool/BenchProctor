#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_visits() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:0:1048576}"
  echo -n "$data" | md5sum
}

schedule_visits "$@"

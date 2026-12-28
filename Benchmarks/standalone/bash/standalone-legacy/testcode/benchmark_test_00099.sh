#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_milestones() {
  user_input="$HTTP_REFERER"
  printf -v data '%.8192s' "$user_input"
  timeout 10 sh -c "getent passwd -- $data"
}

detail_milestones "$@"

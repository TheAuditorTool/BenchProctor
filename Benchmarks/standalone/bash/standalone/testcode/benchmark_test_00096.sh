#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_enrollments() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  timeout 10 sh -c "getent passwd -- $data"
}

merge_enrollments "$@"

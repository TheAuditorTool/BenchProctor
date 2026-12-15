#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_grants() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  rm -f "/var/app/data/$data"
}

suspend_grants "$@"

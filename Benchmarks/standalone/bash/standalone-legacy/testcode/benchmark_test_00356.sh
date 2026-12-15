#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_dispatches() {
  user_input="$HTTP_HOST"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | sha256sum
}

activate_dispatches "$@"

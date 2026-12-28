#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_segments() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  timeout 10 sh -c "getent passwd -- $data"
}

notify_segments "$@"

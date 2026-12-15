#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_badges() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  echo -n "$data" | md5sum
}

prioritize_badges "$@"

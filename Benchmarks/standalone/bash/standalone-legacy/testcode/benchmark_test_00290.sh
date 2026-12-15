#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_terms() {
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  timeout 10 sh -c "getent passwd -- $data"
}

activate_terms "$@"

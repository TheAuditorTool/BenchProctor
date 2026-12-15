#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_fleets() {
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  timeout 10 sh -c "getent passwd -- $data"
}

publish_fleets "$@"

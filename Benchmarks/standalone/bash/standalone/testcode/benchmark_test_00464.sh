#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_fulfillments() {
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  echo "data" > "$checked_path"
}

settle_fulfillments "$@"

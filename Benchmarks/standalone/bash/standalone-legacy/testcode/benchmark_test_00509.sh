#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_parcels() {
  user_input="$APP_INPUT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  echo -n "$data" | md5sum
}

plan_parcels "$@"

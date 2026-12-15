#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_agreements() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  rm -f "/var/app/data/$data"
}

update_agreements "$@"

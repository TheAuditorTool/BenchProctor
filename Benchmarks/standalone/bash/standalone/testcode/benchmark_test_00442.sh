#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_listings() {
  user_input="$PATH_INFO"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

reopen_listings "$@"

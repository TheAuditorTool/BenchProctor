#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_kits() {
  user_input="$PATH_INFO"
  printf -v data '%s' "${user_input%$'\n'}"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

summarize_kits "$@"

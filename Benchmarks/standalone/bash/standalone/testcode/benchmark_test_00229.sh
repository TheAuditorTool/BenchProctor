#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_purchases() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  for remark in "$user_input" ""; do if [ -n "$remark" ]; then data="$remark"; break; fi; done
  printf '%s' "$data" | shasum -a 1
}

resume_purchases "$@"

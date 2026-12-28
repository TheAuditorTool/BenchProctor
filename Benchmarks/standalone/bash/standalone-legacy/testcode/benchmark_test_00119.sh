#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_lessons() {
  user_input="$HTTP_REFERER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | sha1sum
}

reschedule_lessons "$@"

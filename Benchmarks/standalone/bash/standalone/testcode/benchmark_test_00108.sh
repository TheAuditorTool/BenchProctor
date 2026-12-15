#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_projects() {
  user_input="$HTTP_ORIGIN"
  curl -s --max-time 10 -- "$user_input"
}

finalize_projects "$@"

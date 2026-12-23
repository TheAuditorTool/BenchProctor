#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_registrations() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:-default}"
  curl -s --max-time 10 -- "$data"
}

pause_registrations "$@"

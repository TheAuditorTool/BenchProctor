#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_customers() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data="${user_input:-default}"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

resume_customers "$@"

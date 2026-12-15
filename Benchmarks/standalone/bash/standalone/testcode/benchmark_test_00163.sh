#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_plans() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  rm -f "/var/app/data/$data"
}

prioritize_plans "$@"

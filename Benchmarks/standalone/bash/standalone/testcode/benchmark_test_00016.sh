#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_appointments() {
  user_input="$(cat /dev/stdin)"
  segment="${user_input//..\//}"
  rm -f "/var/app/data/$segment"
}

reserve_appointments "$@"

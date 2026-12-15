#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_pickups() {
  user_input="$HTTP_ACCEPT"
  data="${user_input//$'\t'/ }"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

tally_pickups "$@"

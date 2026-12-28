#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_inspections() {
  user_input="$HTTP_COOKIE"
  data=""
  data+="${user_input}"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

rank_inspections "$@"

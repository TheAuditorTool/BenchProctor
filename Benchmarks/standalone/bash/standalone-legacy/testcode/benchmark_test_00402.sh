#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_trainings() {
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

publish_trainings "$@"

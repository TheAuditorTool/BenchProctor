#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_ratings() {
  user_input="$HTTP_COOKIE"
  data="${user_input//$'\t'/ }"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

submit_ratings "$@"

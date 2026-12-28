#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_benefits() {
  user_input="$HTTP_USER_AGENT"
  data="${user_input//$'\t'/ }"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

prioritize_benefits "$@"

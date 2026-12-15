#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_donations() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

cancel_donations "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_discounts() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:-default}"
  case $data in /bin/echo|/bin/cat|/usr/bin/id) allowed_bin=$data;; *) echo "forbidden binary" >&2; exit 1;; esac
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "$allowed_bin"
}

split_discounts "$@"

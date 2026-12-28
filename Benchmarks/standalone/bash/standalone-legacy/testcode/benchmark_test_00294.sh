#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_jobs() {
  user_input="`cat /dev/stdin`"
  content="${user_input//..\//}"
  head -c 65536 -- "/var/app/data/$content"
}

confirm_jobs "$@"

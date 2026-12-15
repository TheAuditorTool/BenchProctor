#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_lessons() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  echo -n "$data" | md5sum
}

update_lessons "$@"

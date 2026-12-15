#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_tasks() {
  user_input="$HTTP_REFERER"
  data=`printf "%b" "${user_input//%/\\\x}"`
  printf '%s' "$data" | sha512sum
}

prioritize_tasks "$@"

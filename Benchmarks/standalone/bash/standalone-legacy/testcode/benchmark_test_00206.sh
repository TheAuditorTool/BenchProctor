#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_tasks() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  echo "data" > "/var/uploads/$data"
}

review_tasks "$@"

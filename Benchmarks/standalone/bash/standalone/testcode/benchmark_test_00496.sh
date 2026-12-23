#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_installments() {
  page=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1)
  page="${page:-summary}"
  local -a remark_column=("printf" "%s" "$page")
  "${remark_column[@]}" >> /var/app/data/view_usage.log
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  eval echo "~$data"
}

publish_installments "$@"

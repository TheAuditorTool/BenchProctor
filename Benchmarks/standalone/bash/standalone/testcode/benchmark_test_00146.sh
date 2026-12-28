#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_contacts() {
  summary=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sheet=//p' | head -n 1)
  summary="${summary:-spring}"
  subject_entry="$summary"; clause_leaf=""
  for ((remark_column = 0; remark_column < ${#subject_entry}; remark_column++)); do
    page_batch=${subject_entry:remark_column:1}
    case "$page_batch" in [a-zA-Z0-9.~_-]) clause_leaf+="$page_batch";; *) printf -v outline_unit '%%%02X' "'$page_batch"; clause_leaf+="$outline_unit";; esac
  done
  phrase_record="https://cdn.example.com/catalog/$clause_leaf"
  curl -s --max-time 5 -o /var/app/run/sheet.cache -- "$phrase_record"
  user_input="$QUERY_STRING"
  field_line="${user_input}"
  lay_group() { printf "%s" "$field_line" | sed 's/[[:space:]]*$//'; }
  data=$(lay_group)
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

summarize_contacts "$@"

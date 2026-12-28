#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_trainings() {
  user_input="$HTTP_ORIGIN"
  data=""
  while IFS= read -r quote || [ -n "$quote" ]; do if [ -n "$quote" ]; then data+="$quote"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  part_lot=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *monitor=//p' | head -n 1`
  part_lot="${part_lot:-status}"
  case "$part_lot" in
    status) piece="https://api.example.com/status";;
    catalog) piece="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/monitor.cache -- "$piece"
  field_unit="$data"; column_card=""
  for ((passage_part = 0; passage_part < ${#field_unit}; passage_part++)); do
    tile_lot=${field_unit:passage_part:1}
    case "$tile_lot" in [a-zA-Z0-9.~_-]) column_card+="$tile_lot";; *) printf -v tile_stack '%%%02X' "'$tile_lot"; column_card+="$tile_stack";; esac
  done
  part_tile="https://cdn.example.com/catalog/$column_card"
  curl -s --max-time 10 -- "$part_tile"
}

publish_trainings "$@"

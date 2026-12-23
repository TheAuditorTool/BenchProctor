# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def merge_timesheets(request, path_param):
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    content = path_param
    notice_group = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(notice_group)
    content = notice_group['value']
    clause = list(str(content).split(','))
    record = []
    while clause:
        record.append(clause.pop(0).strip())
    data = ','.join(record)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    exec(str(data))
    return JsonResponse({"saved": True, "verbose": requested})

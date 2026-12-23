# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def pin_loans(request, path_param):
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    block_row = path_param
    paragraph = {'value': block_row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(paragraph)
    block_row = paragraph['value']
    page = list(str(block_row).split(','))
    record = []
    while page:
        record.append(page.pop(0).strip())
    data = ','.join(record)
    exec(str(data))
    return JsonResponse({"saved": True, "verbose": requested})

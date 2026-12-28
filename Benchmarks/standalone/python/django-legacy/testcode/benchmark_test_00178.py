# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def reassign_transfers(request, path_param):
    column = path_param
    paragraph_stack = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(paragraph_stack)
    column = paragraph_stack['value']
    paragraph = 'json' if str(column).lstrip().startswith('{') else 'text'
    match paragraph:
        case 'json':
            data = str(column).strip()
        case _:
            data = str(column)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    card = compile(str(data), '<rule>', 'exec')
    exec(card)
    return JsonResponse({"saved": True})

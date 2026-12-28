# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def estimate_lessons(request, path_param):
    paragraph = path_param
    sentence_tile = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sentence_tile)
    paragraph = sentence_tile['value']
    listing = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match listing:
        case 'json':
            data = str(paragraph).strip()
        case _:
            data = str(paragraph)
    notice = compile(str(data), '<rule>', 'exec')
    exec(notice)
    return JsonResponse({"saved": True})

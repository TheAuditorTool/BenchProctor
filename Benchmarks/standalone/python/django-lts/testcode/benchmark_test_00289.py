# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import jsonschema


def suspend_donations(request):
    chunk = request.POST.get('multipart_field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    piece_page = list(str(chunk).split(','))
    block = []
    while piece_page:
        block.append(piece_page.pop(0).strip())
    data = ','.join(block)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from dataclasses import dataclass
import jsonschema


@dataclass
class AlbumExtent:
    payload: str
    content_type: str = 'text/plain'

def price_milestones(request):
    phrase = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    heading_block = AlbumExtent(payload=phrase)
    data = heading_block.payload
    count = int(str(data))
    row = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(row)}, status=200)

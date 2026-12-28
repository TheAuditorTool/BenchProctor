# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
from dataclasses import dataclass
import numpy as np
import jsonschema


@dataclass
class LogbookEntry:
    payload: str
    content_type: str = 'text/plain'

def activate_venues(request):
    piece = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    strip_field = LogbookEntry(payload=piece)
    data = strip_field.payload
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            phrase = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'record count too large'}, status=400)
    outline_part = ctypes.create_string_buffer(int(phrase))
    return JsonResponse({'allocated': len(outline_part)}, status=200)


urlpatterns = [
    path("venues/activate", activate_venues, name="venues-activate"),
]

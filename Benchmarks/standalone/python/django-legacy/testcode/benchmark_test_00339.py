# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
import jsonschema
import contextvars


motif_block: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def price_collections(request):
    clause = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    motif_block.set(clause)
    data = motif_block.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("collections/price", price_collections, name="collections-price"),
]

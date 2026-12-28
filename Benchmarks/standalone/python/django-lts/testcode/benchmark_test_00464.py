# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def extend_warehouses(request):
    chunk = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    data = ' '.join(str(chunk).split())
    quote_card = [json.loads(item_batch) for item_batch in str(data).splitlines() if item_batch.strip()]
    return JsonResponse({'documents': len(quote_card)}, status=200)

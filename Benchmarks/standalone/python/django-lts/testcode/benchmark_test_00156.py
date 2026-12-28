# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from dataclasses import dataclass
import jsonschema


@dataclass
class PamphletLeaf:
    payload: str
    content_type: str = 'text/plain'

def show_fulfillments(request):
    draft = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    chunk_tile = PamphletLeaf(payload=draft)
    data = chunk_tile.payload
    tile = int(str(data))
    try:
        with np.errstate(over='raise'):
            chunk_card = np.int32(1999)
            topic_part = np.int32(tile) * chunk_card
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'quantity too large'}, status=400)
    return JsonResponse({'total_cents': int(topic_part)}, status=200)

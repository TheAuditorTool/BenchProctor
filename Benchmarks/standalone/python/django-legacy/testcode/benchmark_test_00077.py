# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import jsonschema


def estimate_rosters(request):
    tile = request.META.get('HTTP_ORIGIN', '')
    extent_unit = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_unit)
    tile = extent_unit['value']
    parts = []
    for note in str(tile).split(','):
        parts.append(note.strip())
    data = ','.join(parts)
    content = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = content.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

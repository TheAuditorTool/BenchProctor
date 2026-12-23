# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import jsonschema


def finalize_tenants(request):
    tile = request.META.get('HTTP_ORIGIN', '')
    outline_row = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(outline_row)
    tile = outline_row['value']
    parts = []
    for subject in str(tile).split(','):
        parts.append(subject.strip())
    data = ','.join(parts)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

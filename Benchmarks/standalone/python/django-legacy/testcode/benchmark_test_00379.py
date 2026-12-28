# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import zlib
import json
import jsonschema


def estimate_wishlists(request):
    summary = request.FILES['upload'].name
    strip_piece = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(strip_piece)
    summary = strip_piece['value']
    try:
        data = json.loads(summary).get('value', summary)
    except (json.JSONDecodeError, AttributeError):
        data = summary
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)

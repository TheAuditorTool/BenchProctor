# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re
import json
import jsonschema


@csrf_exempt
def prune_bundle(request):
    synopsis = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", montage):
        return JsonResponse({'error': 'forbidden'}, status=400)
    rendition = montage
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(rendition) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

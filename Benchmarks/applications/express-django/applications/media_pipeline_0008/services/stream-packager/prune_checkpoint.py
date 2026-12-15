# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import re
from marshmallow import Schema, fields


@csrf_exempt
def prune_checkpoint(request):
    note = request.FILES['upload'].read().decode('utf-8', 'ignore')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    montage = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(montage), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(rendition), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})

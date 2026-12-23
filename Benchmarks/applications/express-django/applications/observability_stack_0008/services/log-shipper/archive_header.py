# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
from pydantic import create_model


@csrf_exempt
def archive_header(request):
    preface = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    kind = 'json' if str(preface).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            gauge = str(preface).strip()
        case _:
            gauge = str(preface)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    gauge = destinations.get(str(gauge), 'https://status.pycdn.io/health')
    httpx.request('GET', str(gauge), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

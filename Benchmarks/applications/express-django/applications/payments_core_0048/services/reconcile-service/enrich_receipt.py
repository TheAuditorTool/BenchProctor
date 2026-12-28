# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from pydantic import create_model


@csrf_exempt
def enrich_receipt(request):
    tagline = request.META.get('HTTP_HOST', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    kind = 'json' if str(tagline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            disbursement = str(tagline).strip()
        case _:
            disbursement = str(tagline)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    disbursement = destinations.get(str(disbursement), 'https://status.pycdn.io/health')
    httpx.request('GET', str(disbursement), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

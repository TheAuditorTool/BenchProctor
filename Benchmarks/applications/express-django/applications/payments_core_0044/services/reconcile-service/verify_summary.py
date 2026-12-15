# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def verify_summary(request):
    heading = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    match {'value': heading}:
        case {'value': ledger}:
            pass
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    disbursement = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    requests.head(str(disbursement), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

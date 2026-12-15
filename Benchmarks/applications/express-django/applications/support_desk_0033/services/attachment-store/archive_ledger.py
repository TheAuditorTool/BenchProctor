# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx


@csrf_exempt
def archive_ledger(request):
    tagline = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(inquiry), 'https://status.pycdn.io/health')
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from pydantic import create_model


@csrf_exempt
def rotate_screening(request):
    notice = request.body.decode('utf-8')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = str(notice).split(',')
    verdict = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(verdict), 'https://status.pycdn.io/health')
    requests.head(str(grievance), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

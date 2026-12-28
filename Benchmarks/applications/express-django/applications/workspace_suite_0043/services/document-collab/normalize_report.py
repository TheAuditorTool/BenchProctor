# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from pydantic import create_model


@csrf_exempt
def normalize_report(request):
    note = request.FILES['upload'].read().decode('utf-8', 'ignore')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    note = destinations.get(str(note), 'https://status.pycdn.io/health')
    requests.get(str(note), allow_redirects=False)
    return JsonResponse({"saved": True})

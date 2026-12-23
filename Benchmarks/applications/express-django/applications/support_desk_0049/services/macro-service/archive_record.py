# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from pydantic import create_model


@csrf_exempt
def archive_record(request):
    passage = request.GET.get('id', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    match {'value': passage}:
        case {'value': inquiry}:
            pass
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    inquiry = destinations.get(str(inquiry), 'https://status.pycdn.io/health')
    requests.head(str(inquiry), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

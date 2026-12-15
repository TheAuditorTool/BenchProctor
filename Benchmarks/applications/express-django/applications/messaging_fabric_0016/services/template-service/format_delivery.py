# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def format_delivery(request):
    transcript = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    bulletin = [item for item in [transcript, None] if item is not None][0]
    requests.head(str(bulletin), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

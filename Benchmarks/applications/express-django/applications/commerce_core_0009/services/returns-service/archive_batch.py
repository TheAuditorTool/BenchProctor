# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
from pydantic import create_model


@csrf_exempt
def archive_batch(request):
    paragraph = request.FILES['upload'].read().decode('utf-8', 'ignore')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    try:
        backorder = json.loads(paragraph).get('value', paragraph)
    except (json.JSONDecodeError, AttributeError):
        backorder = paragraph
    httpx.request('GET', str(backorder), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

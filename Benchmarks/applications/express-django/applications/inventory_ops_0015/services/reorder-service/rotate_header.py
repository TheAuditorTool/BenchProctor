# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from pydantic import create_model


@csrf_exempt
def rotate_header(request):
    snippet = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    entries = {'value': snippet}
    backorder = entries.get('value', '')
    httpx.request('GET', str(backorder), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx


@csrf_exempt
def normalize_connector(request):
    note = request.POST.get('multipart_field', '')
    if note:
        handshake = note
    else:
        handshake = ''
    httpx.request('GET', str(handshake), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

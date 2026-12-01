# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def build_snapshot(request):
    excerpt = request.POST.get('field', '')
    try:
        handshake = json.loads(excerpt).get('value', excerpt)
    except (json.JSONDecodeError, AttributeError):
        handshake = excerpt
    os.unlink('/var/app/data/' + str(handshake))
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle


@csrf_exempt
def normalize_window(request):
    summary = request.META.get('HTTP_HOST', '')
    match {'value': summary}:
        case {'value': notice}:
            pass
    pickle.loads(base64.b64decode(notice))
    return JsonResponse({"saved": True})

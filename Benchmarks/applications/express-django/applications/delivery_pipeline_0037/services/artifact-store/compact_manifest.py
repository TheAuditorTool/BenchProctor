# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle


@csrf_exempt
def compact_manifest(request):
    synopsis = request.META.get('HTTP_AUTHORIZATION', '')
    kind = 'json' if str(synopsis).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            summary = str(synopsis).strip()
        case _:
            summary = str(synopsis)
    pickle.loads(base64.b64decode(summary))
    return JsonResponse({"saved": True})

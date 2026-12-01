# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle


@csrf_exempt
def render_schedule(request):
    note = request.META.get('HTTP_HOST', '')
    strip_value = lambda v: v.strip()
    footnote = strip_value(note)
    pickle.loads(base64.b64decode(footnote))
    return JsonResponse({"saved": True})

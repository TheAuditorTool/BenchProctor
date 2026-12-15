# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle


def reassign_carts(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    parts = str(accept_value).split(',')
    data = ' '.join(parts)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})

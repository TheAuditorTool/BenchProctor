# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle


def BenchmarkTest00158(request):
    user_id = request.GET.get('id', '')
    pickle.loads(base64.b64decode(user_id))
    return JsonResponse({"saved": True})

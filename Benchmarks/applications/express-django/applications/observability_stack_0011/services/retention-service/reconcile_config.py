# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def reconcile_config(request):
    caption = request.META.get('HTTP_USER_AGENT', '')
    def normalize(value):
        return value.strip()
    gauge = normalize(caption)
    os.system('echo ' + str(gauge))
    return JsonResponse({"saved": True})

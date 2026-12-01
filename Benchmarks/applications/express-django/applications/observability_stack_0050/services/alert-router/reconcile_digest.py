# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def reconcile_digest(request):
    subtitle = request.body.decode('utf-8')
    gauge = subtitle if subtitle else 'default'
    requests.get(str(gauge), allow_redirects=False)
    return JsonResponse({"saved": True})

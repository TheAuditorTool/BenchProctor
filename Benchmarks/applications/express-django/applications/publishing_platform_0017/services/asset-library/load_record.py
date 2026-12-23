# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def load_record(request):
    summary = request.POST.get('multipart_field', '')
    addendum = f'{summary!s}'
    requests.post(str(addendum), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

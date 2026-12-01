# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def fetch_ledger(request):
    note = request.META.get('HTTP_USER_AGENT', '')
    strip_value = lambda v: v.strip()
    footnote = strip_value(note)
    subprocess.run(['echo', footnote], shell=False)
    return JsonResponse({"saved": True})

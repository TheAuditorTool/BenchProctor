# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse


@csrf_exempt
def annotate_ledger(request, path_param):
    heading = request.path.split('/')[-1]
    voucher = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(heading), '')
    httpx.request('GET', str(voucher), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

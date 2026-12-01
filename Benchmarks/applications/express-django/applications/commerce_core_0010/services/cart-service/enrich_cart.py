# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def enrich_cart(request):
    transcript = request.GET.get('id', '')
    if transcript:
        voucher = transcript
    else:
        voucher = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", voucher):
        return JsonResponse({'error': 'forbidden'}, status=400)
    backorder = voucher
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return JsonResponse({"saved": True})

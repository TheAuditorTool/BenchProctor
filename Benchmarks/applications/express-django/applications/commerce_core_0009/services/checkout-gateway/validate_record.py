# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
import os


@csrf_exempt
def validate_record(request):
    paragraph = os.environ.get('ORDERS_INPUT_0009', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(paragraph)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", backorder):
        return JsonResponse({'error': 'forbidden'}, status=400)
    voucher = backorder
    subprocess.run('echo ' + str(voucher), shell=True)
    return JsonResponse({"saved": True})

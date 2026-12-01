# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def render_manifest(request):
    summary = os.environ.get('ORDERS_INPUT_0051', '')
    strip_value = lambda v: v.strip()
    voucher = strip_value(summary)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", voucher):
        return JsonResponse({'error': 'forbidden'}, status=400)
    backorder = voucher
    os.system('echo ' + str(backorder))
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
import subprocess


@csrf_exempt
def validate_ledger(request):
    snippet = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    voucher = str(snippet).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(voucher), text=True, capture_output=True)
    return JsonResponse({"saved": True})

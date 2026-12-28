# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
import subprocess


def transfer_reservations(request):
    detail = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    excerpt_record = str(detail).split(',')
    data = ' '.join(excerpt_record)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

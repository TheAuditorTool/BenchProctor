# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
import json


def summarize_receipts(request):
    entry = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = '%s' % (entry,)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})

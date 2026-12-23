# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
import json


logging.basicConfig(level=logging.INFO)

def finalize_tours(request):
    requested = request.GET.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    excerpt = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = '%s' % (excerpt,)
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "threshold": requested})

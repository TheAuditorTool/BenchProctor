# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def pin_rosters(request):
    block = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = str(block).replace('\x00', '')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})

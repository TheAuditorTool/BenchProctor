# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json


def rank_grants(request):
    subject = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    field_sheet = str(subject).split(',')
    data = ' '.join(field_sheet)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})

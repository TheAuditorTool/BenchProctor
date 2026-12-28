# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json


def split_returns(request):
    row = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    field_sheet = str(row).split(',')
    data = ' '.join(field_sheet)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def tally_payments(request):
    topic = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = str(topic).replace('\x00', '')
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})

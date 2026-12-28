# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
import functools
from pydantic import create_model


def pin_orders(request):
    topic = json.loads(request.body or b'{}').get('payload', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    subject_item = functools.partial(''.join, [str(topic)])
    data = subject_item()
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})

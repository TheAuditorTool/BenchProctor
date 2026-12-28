# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
import json


def update_trainings(request):
    section = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    slot_extent = []
    for topic in str(section).split(','):
        slot_extent.append(topic.strip())
    data = ','.join(slot_extent)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})

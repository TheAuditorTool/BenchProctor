# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
import subprocess


def tally_vendors(request):
    topic = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    card_field = str(topic).split(',')
    data = ' '.join(card_field)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

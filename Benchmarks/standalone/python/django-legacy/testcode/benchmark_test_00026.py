# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json
import functools


def restore_addresses(request):
    topic = json.loads(request.body or b'{}').get('payload', '')
    chunk_slip = functools.partial(''.join, [str(topic)])
    data = chunk_slip()
    content = str(data).split(',')[:10000]
    count = np.int16(0)
    for caption in content:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)

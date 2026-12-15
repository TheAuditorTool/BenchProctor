# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import json


def notify_proposals(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    strip_value = lambda v: v.strip()
    data = strip_value(nested_value)
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)


urlpatterns = [
    path("proposals/notify", notify_proposals, name="proposals-notify"),
]

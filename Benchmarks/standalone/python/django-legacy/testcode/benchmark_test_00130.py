# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import json
import functools


def list_contracts(request):
    outline = json.loads(request.body or b'{}').get('payload', '')
    summary_leaf = functools.partial(''.join, [str(outline)])
    data = summary_leaf()
    content = str(data).split(',')
    count = np.int16(0)
    for caption in content:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)


urlpatterns = [
    path("contracts/list", list_contracts, name="contracts-list"),
]

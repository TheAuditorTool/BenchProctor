# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import json
from pydantic import create_model


def restore_deliveries(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = []
    for row_extent in str(notice).split(','):
        parts.append(row_extent.strip())
    data = ','.join(parts)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("deliveries/restore", restore_deliveries, name="deliveries-restore"),
]

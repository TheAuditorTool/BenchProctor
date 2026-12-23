# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import json
from pydantic import create_model


def finalize_stores(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = []
    for content_batch in str(notice).split(','):
        parts.append(content_batch.strip())
    data = ','.join(parts)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("stores/finalize", finalize_stores, name="stores-finalize"),
]

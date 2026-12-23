# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import json


def reserve_dispatches(request):
    entry = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    match {'value': entry}:
        case {'value': data}:
            pass
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("dispatches/reserve", reserve_dispatches, name="dispatches-reserve"),
]

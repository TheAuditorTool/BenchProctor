# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from pydantic import create_model


def rank_channels(request):
    segment = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '{}'.format(segment)
    slot_extent = json.loads(data)
    return JsonResponse({'parsed': str(slot_extent)}, status=200)


urlpatterns = [
    path("channels/rank", rank_channels, name="channels-rank"),
]

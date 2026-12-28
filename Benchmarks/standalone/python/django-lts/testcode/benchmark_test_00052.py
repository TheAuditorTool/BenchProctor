# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from pydantic import create_model
from pathlib import Path


def pause_segments(request):
    cell = json.loads(request.body or b'{}').get('payload', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = '{}'.format(cell)
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("segments/pause", pause_segments, name="segments-pause"),
]

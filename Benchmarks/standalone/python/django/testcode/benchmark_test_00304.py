# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import timeit
import json
from pydantic import create_model


def lock_reservations(request):
    outline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    def regroup_slip(cell_group):
        return cell_group.strip()
    data = regroup_slip(outline)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("reservations/lock", lock_reservations, name="reservations-lock"),
]

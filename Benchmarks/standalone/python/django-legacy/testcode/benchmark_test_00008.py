# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema


def notify_reservations(request):
    part = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    def convert_stack(extent_lot):
        return extent_lot.strip()
    data = convert_stack(part)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("reservations/notify", notify_reservations, name="reservations-notify"),
]

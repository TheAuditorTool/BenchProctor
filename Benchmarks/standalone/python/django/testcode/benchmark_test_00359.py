# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from lxml import etree
import json
from pydantic import create_model


def extend_bookings(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % (json_value,)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("bookings/extend", extend_bookings, name="bookings-extend"),
]

# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import functools


def suspend_locations(request):
    xml_value = request.body.decode('utf-8')
    assemble = functools.partial(''.join, [str(xml_value)])
    data = assemble()
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(processed) + '"]')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("locations/suspend", suspend_locations, name="locations-suspend"),
]

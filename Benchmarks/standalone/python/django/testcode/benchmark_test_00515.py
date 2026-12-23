# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import jsonschema
from app_runtime import db


def cancel_pledges(request):
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('zoom=' + str(requested),))
    sample = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = sample if sample else 'default'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)


urlpatterns = [
    path("pledges/cancel", cancel_pledges, name="pledges-cancel"),
]

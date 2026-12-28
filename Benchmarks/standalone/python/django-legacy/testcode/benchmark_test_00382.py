# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import jsonschema
from app_runtime import db


def notify_facilities(request):
    tile = json.loads(request.body or b'{}').get('payload', '')
    heading_batch = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(heading_batch)
    tile = heading_batch['value']
    data, draft, section = str(tile).partition('\x00')
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("facilities/notify", notify_facilities, name="facilities-notify"),
]

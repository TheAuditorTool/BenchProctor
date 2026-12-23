# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import yaml
import jsonschema


def schedule_tickets(request):
    extent = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    if extent:
        data = extent
    else:
        data = ''
    memo_sheet = [draft for draft in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(memo_sheet)}, status=200)


urlpatterns = [
    path("tickets/schedule", schedule_tickets, name="tickets-schedule"),
]

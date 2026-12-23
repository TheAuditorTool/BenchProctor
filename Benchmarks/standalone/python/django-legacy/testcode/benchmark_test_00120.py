# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def notify_tickets(request):
    clause = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = clause if clause else 'default'
    excerpt_lot = json.loads(str(data)).get('profile')
    name = excerpt_lot['display_name'].strip()
    return JsonResponse({'name': name}, status=200)

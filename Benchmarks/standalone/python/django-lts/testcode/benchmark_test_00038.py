# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import jsonschema
from app_runtime import db


class UpdateCarts(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        _request_doc = {'value': nested_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        nested_value = _request_doc['value']
        try:
            data = json.loads(nested_value).get('value', nested_value)
        except (json.JSONDecodeError, AttributeError):
            data = nested_value
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return JsonResponse({'archived': changed.rowcount}, status=200)

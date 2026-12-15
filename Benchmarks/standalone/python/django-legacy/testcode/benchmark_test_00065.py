# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import jsonschema
from app_runtime import db


class ReopenExpenses(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(json_value),))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        return JsonResponse({'record': dict(record) if record else None}, status=200)

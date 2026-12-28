# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db_conn


class TransferChannels(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        if not re.fullmatch("^(asc|desc|name|created).*$", str(raw_body)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        raw_body = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(raw_body), str(raw_body))
        db_conn.execute('SELECT * FROM users ORDER BY ' + str(raw_body))
        return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


class SubmitDonations(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        if raw_body:
            data = raw_body
        else:
            data = ''
        db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(data, 1)])
        db_conn.commit()
        return JsonResponse({"saved": True})

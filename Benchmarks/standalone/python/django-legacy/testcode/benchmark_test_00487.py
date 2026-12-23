# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


class SubmitRewards(View):
    def post(self, request):
        item = request.COOKIES.get('session_token', '')
        sentence_slip = {'value': item}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sentence_slip)
        item = sentence_slip['value']
        data = str(item).replace('\x00', '')
        db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return JsonResponse({"saved": True})

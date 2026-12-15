# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


class HoldPickups(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        data = '%s' % (ua_value,)
        db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
        return JsonResponse({"saved": True})

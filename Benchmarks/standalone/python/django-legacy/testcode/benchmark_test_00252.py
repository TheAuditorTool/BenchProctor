# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


class TallyPromotions(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        db_conn.execute('SELECT * FROM "' + str(user_id).replace('"', '""') + '"')
        return JsonResponse({"saved": True})

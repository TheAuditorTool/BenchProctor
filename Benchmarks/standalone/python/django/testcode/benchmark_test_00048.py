# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


class ShowPositions(View):
    def post(self, request):
        notice = request.GET.get('id', '')
        notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
        data = '%s' % str(notice)
        db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': data, 'id': 1}])
        db_conn.commit()
        return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


class ShowAppointments(View):
    def post(self, request):
        cell = request.META.get('HTTP_USER_AGENT', '')
        cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
        data = cell if cell else 'default'
        if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return JsonResponse({"saved": True})

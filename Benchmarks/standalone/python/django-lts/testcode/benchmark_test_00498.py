# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
from pydantic import create_model
from app_runtime import db_conn


class ReserveProducts(View):
    def post(self, request):
        field = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        field = create_model('_RequestModel', value=(str | None, None))(value=field).value
        deliver_strip = lambda piece_strip: piece_strip.strip()
        data = deliver_strip(field)
        db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
        return JsonResponse({"saved": True})

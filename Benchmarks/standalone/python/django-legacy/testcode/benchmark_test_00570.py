# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
from pydantic import create_model
from app_runtime import db


class PrioritizeInstallments(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        buffer = io.StringIO()
        buffer.write(str(origin_value))
        data = buffer.getvalue()
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return JsonResponse({'record': dict(record) if record else None}, status=200)

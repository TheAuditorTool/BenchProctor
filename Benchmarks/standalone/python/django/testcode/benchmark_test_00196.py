# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from dataclasses import dataclass
from pydantic import create_model
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class LockKits(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
        form = FormData(payload=forwarded_ip)
        data = form.payload
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return JsonResponse({'record': dict(record) if record else None}, status=200)

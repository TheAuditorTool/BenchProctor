# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class LockDevices(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        data = RequestPayload(xml_value).value
        result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        value = result['name']
        return JsonResponse({'name': str(value)}, status=200)

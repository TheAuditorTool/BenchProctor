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

class ConfirmAddresses(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        data = RequestPayload(auth_header).value
        owned_records = request.session.get('owned_records') or []
        position = str(data).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return JsonResponse({'error': 'forbidden'}, status=403)
        processed = str(owned_records[int(position)])
        ids = [item.strip() for item in str(processed).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)

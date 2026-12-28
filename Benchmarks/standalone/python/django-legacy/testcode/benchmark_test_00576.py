# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
import io
import jsonschema
from app_runtime import db


class ScheduleShifts(View):
    def post(self, request):
        strip = request.POST.get('field', '')
        _request_doc = {'value': strip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        strip = _request_doc['value']
        panel_tile = io.StringIO()
        panel_tile.write(str(strip))
        data = panel_tile.getvalue()
        note = random.choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(note)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)

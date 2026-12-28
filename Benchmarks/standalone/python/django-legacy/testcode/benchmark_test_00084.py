# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import string
import hashlib
import io
import jsonschema
from app_runtime import db


class PriceWishlists(View):
    def post(self, request):
        strip = request.POST.get('field', '')
        _request_doc = {'value': strip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        strip = _request_doc['value']
        draft_extent = io.StringIO()
        draft_extent.write(str(strip))
        data = draft_extent.getvalue()
        slot = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
        token = ''.join(slot)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)

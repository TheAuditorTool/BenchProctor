# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
import jsonschema
from app_runtime import db


class CloseTerms(View):
    def post(self, request):
        posting = request.META.get('HTTP_REFERER', '')
        _request_doc = {'value': posting}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        posting = _request_doc['value']
        data = '%s' % (posting,)
        token = '%032x' % random.SystemRandom().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)

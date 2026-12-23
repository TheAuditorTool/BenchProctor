# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
import base64
import jsonschema
from app_runtime import db


class RankEstimates(View):
    def post(self, request):
        portion = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        _request_doc = {'value': portion}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        portion = _request_doc['value']
        data = '{}'.format(portion)
        portion_lot = list(string.ascii_letters + string.digits)
        random.shuffle(portion_lot)
        token = ''.join(portion_lot[:32])
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)

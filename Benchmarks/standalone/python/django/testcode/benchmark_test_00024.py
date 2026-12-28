# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
import base64
import jsonschema
from app_runtime import db


class ReviewCampaigns(View):
    def post(self, request):
        page = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        subject_lot = {'value': page}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(subject_lot)
        page = subject_lot['value']
        data = '%s' % (page,)
        cell = list(string.ascii_letters + string.digits)
        random.shuffle(cell)
        token = ''.join(cell[:32])
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)

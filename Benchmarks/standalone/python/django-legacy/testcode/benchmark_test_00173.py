# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
import re
from app_runtime import db


class RestoreJobs(View):
    def post(self, request, path_param):
        path_value = path_param
        data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
        token = '%032x' % random.getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)

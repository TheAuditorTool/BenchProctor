# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import hmac
import os


class HoldRentals(View):
    def post(self, request, path_param):
        path_value = path_param
        data = [item for item in [path_value, None] if item is not None][0]
        digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)

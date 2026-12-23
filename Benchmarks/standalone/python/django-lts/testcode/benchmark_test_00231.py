# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from pydantic import create_model


class SchedulePackages(View):
    def post(self, request):
        row = request.GET.get('id', '')
        row = create_model('_RequestModel', value=(str | None, None))(value=row).value
        data = f'{row!s}'
        digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)

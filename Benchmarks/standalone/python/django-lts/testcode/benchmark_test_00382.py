# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from pydantic import create_model


class NotifyDevices(View):
    def post(self, request):
        sample = (request.POST.getlist('tags') or [''])[0]
        sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
        data = str(sample).replace('\x00', '')
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)

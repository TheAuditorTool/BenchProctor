# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request


class SubmitBatches(View):
    def post(self, request):
        topic = request.FILES['upload'].name
        data = str(topic).replace('\x00', '')
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10).read()
        return JsonResponse({"saved": True})

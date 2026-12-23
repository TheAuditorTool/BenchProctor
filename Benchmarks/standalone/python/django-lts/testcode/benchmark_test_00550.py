# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import socket
import urllib.parse
from pydantic import create_model


class SplitEnrollments(View):
    def post(self, request):
        entry = request.FILES['upload'].read().decode('utf-8', 'ignore')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        try:
            data = json.loads(entry).get('value', entry)
        except (json.JSONDecodeError, AttributeError):
            data = entry
        memo_column = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
        memo_column.close()
        return JsonResponse({"saved": True})

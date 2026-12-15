# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import re
from pydantic import create_model


class NotifySeasons(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data, _sep, _rest = str(upload_name).partition('\x00')
        processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
        print('user action: ' + str(processed), file=sys.stderr)
        return JsonResponse({"saved": True})

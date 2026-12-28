# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import base64
from pydantic import create_model
from app_runtime import db


class TallyCarriers(View):
    def post(self, request):
        column = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        column = create_model('_RequestModel', value=(str | None, None))(value=column).value
        data = str(column).replace('\x00', '')
        requested = request.GET.get('bio', '')
        if requested:
            if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
                requested = "'" + requested
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model


class ListAccounts(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        topic = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
        match topic:
            case 'json':
                data = str(raw_body).strip()
            case _:
                data = str(raw_body)
        defusedxml.ElementTree.fromstring(str(data))
        return JsonResponse({"saved": True})

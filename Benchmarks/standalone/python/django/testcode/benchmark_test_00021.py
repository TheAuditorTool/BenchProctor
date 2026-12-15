# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import pickle


class ApproveProjects(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        kind = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(xml_value).strip()
            case _:
                data = str(xml_value)
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class PrioritizeVouchers(View):
    def post(self, request):
        requested = request.GET.get('tab', 'summary')
        topic = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': topic}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        topic = _request_doc['value']
        data = '{}'.format(topic)
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
        resp.cookies['__Host-session'] = str(data)
        resp.cookies['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
        return resp

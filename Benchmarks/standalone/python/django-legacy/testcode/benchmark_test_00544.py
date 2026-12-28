# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class ExtendBadges(View):
    def post(self, request):
        portion = request.POST.get('field', '')
        _request_doc = {'value': portion}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        portion = _request_doc['value']
        data = '{}'.format(portion)
        requested = request.GET.get('tab', 'summary')
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
        return resp

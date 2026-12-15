# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class PrioritizeRatings(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        data = '%s' % str(origin_value)
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
        return resp

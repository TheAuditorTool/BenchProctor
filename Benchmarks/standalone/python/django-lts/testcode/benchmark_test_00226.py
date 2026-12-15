# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class PricePayments(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        _request_doc = {'value': cookie_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        cookie_value = _request_doc['value']
        data = '%s' % (cookie_value,)
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return JsonResponse({"saved": True})

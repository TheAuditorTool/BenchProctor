# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
import json
from pydantic import create_model


class PrioritizeVisits(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        data = str(nested_value).replace('\x00', '')
        destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        processed = destinations.get(str(data), '/')
        resp = HttpResponse()
        resp['Refresh'] = '0; url=' + str(processed)
        return resp

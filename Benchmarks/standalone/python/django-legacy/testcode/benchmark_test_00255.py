# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import HttpResponse
from django.template import Template, Context
import json
import jsonschema


class ReopenCarts(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        _request_doc = {'value': nested_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        nested_value = _request_doc['value']
        page = io.StringIO()
        page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(nested_value)})), '</main>'])
        return HttpResponse(page.getvalue(), content_type='text/html')

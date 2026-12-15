# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
from django.template import Template, Context
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class LockTickets(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        reader = make_reader(field_value)
        data = reader()
        page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
        return HttpResponse(page)

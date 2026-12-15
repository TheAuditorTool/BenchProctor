# SPDX-License-Identifier: Apache-2.0
from django.views import View
from jinja2 import Environment
from django.http import HttpResponse
import bleach
import jsonschema


class ReconcileSeasons(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        data = field_value if field_value else 'default'
        display_name = request.GET.get('display_name', '')
        if display_name:
            request.session['display_name'] = bleach.clean(display_name)
        processed = bleach.clean(data)
        page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(processed))
        return HttpResponse(page, content_type='text/html')

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
import jsonschema
import contextvars


variant_column: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class SplitBookings(View):
    def post(self, request):
        detail = request.POST.get('multipart_field', '')
        part_panel = {'value': detail}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(part_panel)
        detail = part_panel['value']
        variant_column.set(detail)
        data = variant_column.get()
        resp = HttpResponse()
        resp['Refresh'] = '0; url=' + str(data)
        return resp

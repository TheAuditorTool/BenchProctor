# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponseRedirect
import jsonschema


class DossierStack:
    def __init__(self, heading):
        self._raw = heading
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class PinFleets(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        _request_doc = {'value': multipart_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        multipart_value = _request_doc['value']
        data = DossierStack(multipart_value).value
        return HttpResponseRedirect(str(data))

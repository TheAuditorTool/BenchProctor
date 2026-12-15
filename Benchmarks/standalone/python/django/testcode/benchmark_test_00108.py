# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
import jsonschema


class ReopenPrices(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        data = '%s' % str(tag_value)
        with open('/var/app/data/' + str(data), 'r') as fh:
            content = fh.read()
        return HttpResponse(content)

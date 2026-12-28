# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
import jsonschema


logging.basicConfig(level=logging.INFO)

class MergePrograms(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        data = '%s' % str(raw_body)
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})

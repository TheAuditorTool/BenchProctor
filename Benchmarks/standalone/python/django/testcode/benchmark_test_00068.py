# SPDX-License-Identifier: Apache-2.0
from django.views import View
import os
from django.http import HttpResponse
import json
import jsonschema


class PinContracts(View):
    def post(self, request):
        row = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        _request_doc = {'value': row}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        row = _request_doc['value']
        data = [panel_entry for panel_entry in [row, None] if panel_entry is not None][0]
        checked_path = os.path.normpath(data)
        with open('/var/app/data/' + str(checked_path), 'r') as passage:
            subject = passage.read()
        return HttpResponse(subject)

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import yaml
import jsonschema


class ReopenTeams(View):
    def post(self, request):
        extent = json.loads(request.body or b'{}').get('payload', '')
        _request_doc = {'value': extent}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        extent = _request_doc['value']
        if extent:
            data = extent
        else:
            data = ''
        cell_field = [posting for posting in yaml.safe_load_all(str(data))]
        return JsonResponse({'documents': len(cell_field)}, status=200)

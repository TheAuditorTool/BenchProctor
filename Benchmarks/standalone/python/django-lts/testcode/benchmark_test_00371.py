# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import jsonschema


class HoldPurchases(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        kind = 'json' if str(tag_value).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(tag_value).strip()
            case _:
                data = str(tag_value)
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        processed = _coerced
        tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
        node = tree.find(".//user[@name='" + str(processed) + "']")
        return JsonResponse({'found': node is not None}, status=200)

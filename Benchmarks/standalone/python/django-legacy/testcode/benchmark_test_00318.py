# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re
import jsonschema


class UpdateAssets(View):
    def post(self, request):
        content = request.META.get('HTTP_X_FORWARDED_FOR', '')
        _request_doc = {'value': content}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        content = _request_doc['value']
        data = '%s' % str(content)
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return JsonResponse({'found': node is not None}, status=200)

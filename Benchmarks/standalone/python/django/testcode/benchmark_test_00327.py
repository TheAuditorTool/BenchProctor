# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import re
import jsonschema


class LockArticles(View):
    def post(self, request):
        part = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': part}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        part = _request_doc['value']
        data = ','.join(map(str.strip, str(part).split(',')))
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import re
import jsonschema


class ShowChannels(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        data = ' '.join(str(auth_header).split())
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        os.system('echo ' + str(data))
        return JsonResponse({"saved": True})

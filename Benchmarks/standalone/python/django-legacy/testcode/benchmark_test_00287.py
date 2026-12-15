# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import jsonschema


class FinalizeCarriers(View):
    def post(self, request, path_param):
        path_value = path_param
        _request_doc = {'value': path_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        path_value = _request_doc['value']
        parts = []
        for token in str(path_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        code = compile(str(processed), '<rule>', 'exec')
        exec(code)
        return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import io
import jsonschema


class SplitMenus(View):
    def post(self, request, path_param):
        notice = path_param
        _request_doc = {'value': notice}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        notice = _request_doc['value']
        section_field = io.StringIO()
        section_field.write(str(notice))
        data = section_field.getvalue()
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['data'] = str(data)
        return JsonResponse({"saved": True})

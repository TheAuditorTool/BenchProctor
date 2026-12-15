# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class RankPromotions(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        _request_doc = {'value': forwarded_host}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_host = _request_doc['value']
        reader = make_reader(forwarded_host)
        data = reader()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
        return JsonResponse({"saved": True})

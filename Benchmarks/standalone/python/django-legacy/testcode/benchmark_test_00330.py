# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import re
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def publish_claims(request):
    host_value = request.META.get('HTTP_HOST', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    reader = make_reader(host_value)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    timeit.timeit(stmt=str(processed), number=1)
    return JsonResponse({"saved": True})

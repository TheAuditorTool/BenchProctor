# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import jsonschema


def schedule_packages(request):
    cell = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = '{}'.format(cell)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

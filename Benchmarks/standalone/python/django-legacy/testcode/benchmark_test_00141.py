# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import jsonschema


def reschedule_prices(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = '%s' % str(origin_value)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

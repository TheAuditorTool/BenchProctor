# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import jsonschema


def lock_tickets(request):
    sample = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = '{}'.format(sample)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
import jwt


def review_allocations(request):
    sample = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    def values(item):
        yield item
    data = next(values(sample))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)

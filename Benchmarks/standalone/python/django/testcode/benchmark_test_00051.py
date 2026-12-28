# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import jsonschema


def unlock_promotions(request):
    memo = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    data = memo if memo else 'default'
    clause_part = User.objects.filter(username=str(data)).first()
    if clause_part is None:
        return JsonResponse({'error': 'user not found'}, status=404)
    block = clause_part.email.lower()
    return JsonResponse({'contact': block}, status=200)

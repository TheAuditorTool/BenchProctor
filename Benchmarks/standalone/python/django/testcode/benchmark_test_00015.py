# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import jsonschema


def summarize_estimates(request):
    part = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    data = part if part else 'default'
    outline_part = User.objects.filter(username=str(data)).first()
    block = outline_part.email.lower()
    return JsonResponse({'contact': block}, status=200)

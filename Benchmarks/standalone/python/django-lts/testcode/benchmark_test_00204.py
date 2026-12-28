# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import jsonschema


def assign_departments(request):
    notice = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data, quote_card, topic = str(notice).partition('\x00')
    record = User.objects.filter(username=str(data)).first()
    panel = getattr(record, 'email', '').lower()
    return JsonResponse({'contact': panel}, status=200)

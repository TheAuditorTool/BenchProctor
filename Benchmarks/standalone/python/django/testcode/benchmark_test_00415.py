# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from django.contrib.auth.models import User


def rank_leases(request):
    row = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    text_panel = str(row).split(',')
    data = ' '.join(text_panel)
    matches = len(User.objects.raw('SELECT * FROM auth_user WHERE id = %s', [data]))
    return JsonResponse({'matches': matches}, status=200)

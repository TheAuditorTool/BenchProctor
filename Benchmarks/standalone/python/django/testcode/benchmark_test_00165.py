# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from django.contrib.auth.models import User


def confirm_listings(request):
    extent = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    detail_unit = str(extent).split(',')
    data = ' '.join(detail_unit)
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import base64
import jsonschema


def create_units(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    profile = json.loads(str(basic_user)).get('profile')
    if profile is None:
        return JsonResponse({'error': 'no profile'}, status=400)
    name = profile['display_name'].strip()
    return JsonResponse({'name': name}, status=200)

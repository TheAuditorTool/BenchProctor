# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import jsonschema


def hold_credits(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data, _sep, _rest = str(graphql_var).partition('\x00')
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JsonResponse({'name': name}, status=200)


urlpatterns = [
    path("credits/hold", hold_credits, name="credits-hold"),
]

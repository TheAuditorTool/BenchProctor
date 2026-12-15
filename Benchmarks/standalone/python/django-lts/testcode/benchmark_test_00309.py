# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import json
import jsonschema


def submit_payouts(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = '%s' % str(graphql_var)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(checked_path)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("payouts/submit", submit_payouts, name="payouts-submit"),
]

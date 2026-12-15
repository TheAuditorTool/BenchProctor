# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import jsonschema


def publish_estimates(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = raw_body.decode('utf-8', 'ignore') if isinstance(raw_body, bytes) else raw_body
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})

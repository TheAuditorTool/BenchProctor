# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json
import jsonschema


@csrf_exempt
def upload_asset(request):
    citation = json.loads(request.body or b'{}').get("media_payload", "")
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    return HttpResponse(mark_safe('<div>' + str(citation) + '</div>'))

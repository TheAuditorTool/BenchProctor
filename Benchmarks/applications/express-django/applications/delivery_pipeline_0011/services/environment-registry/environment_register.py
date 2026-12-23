# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
import json
import jsonschema


@csrf_exempt
def register_environment(request):
    excerpt = json.loads(request.body or b'{}').get("delivery_payload", "")
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    return FileResponse(open('/var/app/data/' + str(excerpt), 'rb'))

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import json
import jsonschema


def duplicate_subscriptions(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = json.loads(json_value).get('value', '')
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

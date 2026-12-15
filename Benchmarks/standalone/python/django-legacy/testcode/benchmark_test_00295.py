# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import jsonschema


def publish_subscriptions(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(upload_text)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    print('user action: ' + str(processed), file=sys.stderr)
    return JsonResponse({"saved": True})

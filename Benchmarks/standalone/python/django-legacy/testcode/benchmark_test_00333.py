# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


def review_bookings(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    data = ' '.join(str(nested_value).split())
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})

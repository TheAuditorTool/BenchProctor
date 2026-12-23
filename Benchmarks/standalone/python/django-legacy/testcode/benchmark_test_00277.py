# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging
import json
from marshmallow import Schema, fields, validate, ValidationError


logging.basicConfig(level=logging.INFO)

def create_batches(request):
    extent = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = '{}'.format(extent)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("batches/create", create_batches, name="batches-create"),
]

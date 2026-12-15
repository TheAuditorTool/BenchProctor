# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from pathlib import Path


def finalize_contracts(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    data = str(nested_value).replace('\x00', '')
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("contracts/finalize", finalize_contracts, name="contracts-finalize"),
]

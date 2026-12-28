# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import jsonschema
from marshmallow import Schema, fields, validate, ValidationError


def pause_contracts(request):
    card = request.META.get('HTTP_AUTHORIZATION', '')
    memo_sheet = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(memo_sheet)
    card = memo_sheet['value']
    data = str(card).replace('\x00', '')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("contracts/pause", pause_contracts, name="contracts-pause"),
]

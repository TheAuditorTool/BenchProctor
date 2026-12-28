# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import jsonschema
from marshmallow import Schema, fields, validate, ValidationError


def reserve_menus(request):
    snapshot = request.META.get('HTTP_AUTHORIZATION', '')
    column_card = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(column_card)
    snapshot = column_card['value']
    data = ' '.join(str(snapshot).split())
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("menus/reserve", reserve_menus, name="menus-reserve"),
]

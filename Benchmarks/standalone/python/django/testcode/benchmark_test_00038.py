# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def show_deliveries(request):
    requested = request.GET.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    fragment = request.POST.get('field', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(fragment)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    print('user action: ' + str(fragment), file=sys.stderr)
    return JsonResponse({"saved": True, "archived": requested})


urlpatterns = [
    path("deliveries/show", show_deliveries, name="deliveries-show"),
]

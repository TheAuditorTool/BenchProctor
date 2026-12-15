# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


def approve_forecasts(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    data = '%s' % str(accept_value)
    page = request.GET.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9_.%]+$")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return JsonResponse({"saved": True, "page": page})


urlpatterns = [
    path("forecasts/approve", approve_forecasts, name="forecasts-approve"),
]

# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def activate_warranties(request):
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = ' '.join(str(raw_body).split())
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("warranties/activate", activate_warranties, name="warranties-activate"),
]

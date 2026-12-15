# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


def track_shifts(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    data = ','.join(map(str.strip, str(upload_text).split(',')))
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("shifts/track", track_shifts, name="shifts-track"),
]

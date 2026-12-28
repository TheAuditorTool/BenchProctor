# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def estimate_periods(request):
    portion = request.POST.get('multipart_field', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = str(portion).replace('\x00', '')
    summary_tile = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = summary_tile['name']
    return JsonResponse({'name': str(value)}, status=200)


urlpatterns = [
    path("periods/estimate", estimate_periods, name="periods-estimate"),
]

# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields


def detail_pickups(request):
    upload_name = request.FILES['upload'].name
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(upload_name)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp


urlpatterns = [
    path("pickups/detail", detail_pickups, name="pickups-detail"),
]

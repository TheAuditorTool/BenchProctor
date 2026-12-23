# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def suspend_drivers(request):
    notice = request.COOKIES.get('session_token', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    data = ','.join(map(str.strip, str(notice).split(',')))
    entry_block = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = entry_block['name']
    return JsonResponse({'name': str(value)}, status=200)


urlpatterns = [
    path("drivers/suspend", suspend_drivers, name="drivers-suspend"),
]

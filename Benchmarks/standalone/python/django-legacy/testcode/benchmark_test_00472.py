# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def show_vouchers(request):
    upload_name = request.FILES['upload'].name
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    data = ' '.join(str(upload_name).split())
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(data, 1)])
    db_conn.commit()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("vouchers/show", show_vouchers, name="vouchers-show"),
]

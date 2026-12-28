# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn
from django.contrib.auth.models import User


def detail_carriers(request, path_param):
    listing = path_param
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    data, section_field, slot = str(listing).partition('\x00')
    requested = request.GET.get('article', '')
    if requested:
        requested = [page['name'] for page in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
    User.objects.extra(where=['id = %s'], params=[data]).first()
    return JsonResponse({"saved": True, "article": requested})


urlpatterns = [
    path("carriers/detail/<path:path_param>", detail_carriers, name="carriers-detail"),
]

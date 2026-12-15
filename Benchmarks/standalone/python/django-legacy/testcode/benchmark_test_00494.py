# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def reserve_campaigns(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_campaigns',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    page = request.GET.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True, "page": page})


def store_reserve_campaigns(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_campaigns', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("campaigns/reserve", reserve_campaigns, name="campaigns-reserve"),
    path("campaigns/reserve/draft", store_reserve_campaigns, name="campaigns-reserve-draft"),
]

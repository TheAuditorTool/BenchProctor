# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


def reschedule_warehouses(request):
    detail = request.COOKIES.get('session_token', '')
    sentence_slip = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sentence_slip)
    detail = sentence_slip['value']
    data = str(detail).replace('\x00', '')
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': data, 'id': 1}])
    db_conn.commit()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("warehouses/reschedule", reschedule_warehouses, name="warehouses-reschedule"),
]

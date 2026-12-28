# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from app_runtime import db_conn


def schedule_suppliers(request):
    phrase_block = json.loads(request.body or b'{}').get('payload', '')
    parts = []
    for token in str(phrase_block).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("suppliers/schedule", schedule_suppliers, name="suppliers-schedule"),
]

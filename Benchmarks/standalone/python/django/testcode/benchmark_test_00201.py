# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db_conn


def price_pledges(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = '{}'.format(json_value)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})

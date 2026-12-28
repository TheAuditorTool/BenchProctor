# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def reconcile_tasks(request, path_param):
    page = path_param
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    recast_entry = lambda passage_part: passage_part.strip()
    data = recast_entry(page)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})

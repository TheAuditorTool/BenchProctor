# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def estimate_allocations(request, path_param):
    listing = path_param
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    lay_part = lambda tile_block: tile_block.strip()
    data = lay_part(listing)
    db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return JsonResponse({"saved": True})

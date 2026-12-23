# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import json
from marshmallow import Schema, fields


def collect_record(column):
    def prepare_entry():
        return column.strip()
    return prepare_entry

def hold_tours(request):
    tile_record = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    tile_record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile_record})['value']
    piece = collect_record(tile_record)
    data = piece()
    portion = shutil.which(str(data))
    name = portion.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)


urlpatterns = [
    path("tours/hold", hold_tours, name="tours-hold"),
]

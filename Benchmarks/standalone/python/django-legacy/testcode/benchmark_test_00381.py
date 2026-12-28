# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import json
from marshmallow import Schema, fields


def update_plans(request):
    entry = json.loads(request.body or b'{}').get('payload', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    heading_piece = shutil.which(str(entry))
    if heading_piece is not None:
        name = heading_piece.rsplit('/', 1)[-1]
        return JsonResponse({'tool': name}, status=200)
    else:
        return JsonResponse({'error': 'tool not installed'}, status=404)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("plans/update", update_plans, name="plans-update"),
]

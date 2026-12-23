# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def pause_claims(request):
    caption = request.body.decode('utf-8')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data = [page_unit for page_unit in [caption, None] if page_unit is not None][0]
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})

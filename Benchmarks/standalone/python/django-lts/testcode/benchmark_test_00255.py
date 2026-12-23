# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class BulletinPanel:
    payload: str
    content_type: str = 'text/plain'

def extend_bids(request):
    entry = request.POST.get('multipart_field', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    chunk_sheet = BulletinPanel(payload=entry)
    data = chunk_sheet.payload
    tile = shutil.which(str(data))
    if tile is not None:
        name = tile.rsplit('/', 1)[-1]
        return JsonResponse({'tool': name}, status=200)
    else:
        return JsonResponse({'error': 'tool not installed'}, status=404)
    return JsonResponse({"saved": True})

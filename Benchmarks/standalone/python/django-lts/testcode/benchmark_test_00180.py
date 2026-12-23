# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class RosterPart:
    payload: str
    content_type: str = 'text/plain'

def cancel_reservations(request):
    note = request.POST.get('multipart_field', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    sentence_leaf = RosterPart(payload=note)
    data = sentence_leaf.payload
    tile = shutil.which(str(data))
    name = tile.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)

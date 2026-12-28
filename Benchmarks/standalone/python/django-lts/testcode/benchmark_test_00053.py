# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def pin_teams(request):
    snapshot = request.META.get('HTTP_ACCEPT', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    row_panel = {'value': snapshot}
    data = row_panel.get('value', '')
    note = int(str(data))
    tile = np.int32(note) * np.int32(1999)
    return JsonResponse({'total_cents': int(tile)}, status=200)

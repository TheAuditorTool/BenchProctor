# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path
from marshmallow import Schema, fields


def suspend_pledges(request):
    passage = request.body.decode('utf-8')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data, clause_part, row = str(passage).partition('\x00')
    requested = request.GET.get('cover', 'index.html')
    piece = Path('/var/app/data').resolve()
    checked_path = (piece / requested).resolve()
    if piece not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    request.session['cover'] = requested
    listing_panel = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(listing_panel, data))
    if not checked_path.startswith(listing_panel + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True})

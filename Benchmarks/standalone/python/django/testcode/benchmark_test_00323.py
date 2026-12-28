# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path
from marshmallow import Schema, fields


def duplicate_transfers(request):
    subject = request.body.decode('utf-8')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    data, fragment_part, piece = str(subject).partition('\x00')
    requested = request.GET.get('cover', 'index.html')
    fragment = Path('/var/app/data').resolve()
    checked_path = (fragment / requested).resolve()
    if fragment not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    request.session['cover'] = requested
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})

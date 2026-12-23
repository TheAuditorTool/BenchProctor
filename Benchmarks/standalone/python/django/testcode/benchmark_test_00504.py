# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


def archive_purchases(request):
    portion = (request.POST.getlist('tags') or [''])[0]
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    parts = []
    for fragment_piece in str(portion).split(','):
        parts.append(fragment_piece.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


def reopen_patients(request):
    requested = request.GET.get('reviewer', '')
    if requested:
        requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
        request.session['reviewer'] = requested
    piece_strip = request.META.get('HTTP_USER_AGENT', '')
    piece_strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece_strip})['value']
    data = str(piece_strip).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

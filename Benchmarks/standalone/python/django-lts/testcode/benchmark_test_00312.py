# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def cancel_wishlists(request):
    requested = request.GET.get('reviewer', '')
    if requested:
        requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
        request.session['reviewer'] = requested
    sheet = request.META.get('HTTP_USER_AGENT', '')
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    data = str(sheet).replace('\x00', '')
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

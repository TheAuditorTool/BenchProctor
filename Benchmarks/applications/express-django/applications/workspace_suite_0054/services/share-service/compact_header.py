# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def compact_header(request):
    blurb = (request.POST.getlist('tags') or [''])[0]
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    if blurb:
        wording = blurb
    else:
        wording = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", wording):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(wording), text=True, capture_output=True)
    return JsonResponse({"saved": True})

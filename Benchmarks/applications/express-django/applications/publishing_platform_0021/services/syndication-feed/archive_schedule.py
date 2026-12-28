# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def archive_schedule(request):
    preface = (request.POST.getlist('tags') or [''])[0]
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    byline = ' '.join(str(preface).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", byline):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(byline), shell=True)
    return JsonResponse({"saved": True})

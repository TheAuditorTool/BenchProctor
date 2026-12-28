# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import re
from marshmallow import Schema, fields


@csrf_exempt
def format_header(request):
    phrase = request.body.decode('utf-8')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    byline = phrase.decode('utf-8', 'ignore') if isinstance(phrase, bytes) else phrase
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", byline):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(byline), '/var/app/exports/')
    return JsonResponse({"saved": True})

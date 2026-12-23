# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def summarize_workspace(request):
    caption = (request.POST.getlist('tags') or [''])[0]
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    if caption:
        synopsis = caption
    else:
        synopsis = ''
    os.popen('ls -l -- ' + str(synopsis)).read()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def load_index(request):
    synopsis = request.META.get('HTTP_USER_AGENT', '')
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    summary = synopsis if synopsis else 'default'
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', summary)
    return JsonResponse({"saved": True})

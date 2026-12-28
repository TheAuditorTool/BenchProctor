# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def annotate_summary(request):
    wording = request.META.get('HTTP_USER_AGENT', '')
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    handshake = wording if wording else 'default'
    os.system('echo ' + str(handshake))
    return JsonResponse({"saved": True})

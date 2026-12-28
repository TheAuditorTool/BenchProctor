# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def enrich_policy(request):
    phrase = request.META.get('HTTP_X_FORWARDED_HOST', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    match {'value': phrase}:
        case {'value': rendition}:
            pass
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(rendition))
    return JsonResponse({"saved": True})

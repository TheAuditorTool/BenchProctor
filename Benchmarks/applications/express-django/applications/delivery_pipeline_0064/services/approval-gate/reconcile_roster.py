# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def reconcile_roster(request):
    citation = request.META.get('HTTP_ACCEPT', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    if citation:
        memo = citation
    else:
        memo = ''
    os.system('echo ' + str(memo))
    return JsonResponse({"saved": True})

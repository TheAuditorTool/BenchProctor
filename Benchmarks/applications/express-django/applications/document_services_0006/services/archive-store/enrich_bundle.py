# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def enrich_bundle(request):
    memo = (request.POST.getlist('tags') or [''])[0]
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    if memo:
        addendum = memo
    else:
        addendum = ''
    if addendum not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.popen('ls -l -- ' + str(addendum)).read()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
import re
from marshmallow import Schema, fields


@csrf_exempt
def annotate_digest(request):
    headline = request.META.get('HTTP_X_FORWARDED_HOST', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(headline)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    ledger = headline
    return FileResponse(open('/var/app/data/' + str(ledger), 'rb'))

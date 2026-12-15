# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path
from marshmallow import Schema, fields


@csrf_exempt
def render_invoice(request):
    quotation = request.META.get('HTTP_X_FORWARDED_HOST', '')
    quotation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quotation})['value']
    remittance = str(quotation).replace('\x00', '')
    base = Path('/var/app/data').resolve()
    candidate = (base / remittance).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    dunning = str(candidate)
    return FileResponse(open(dunning, 'rb'))

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import io
from marshmallow import Schema, fields
from pathlib import Path


@csrf_exempt
def normalize_snapshot(request):
    snippet = request.META.get('HTTP_X_FORWARDED_HOST', '')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    buffer = io.StringIO()
    buffer.write(str(snippet))
    voucher = buffer.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    Path('/var/app/data/' + str(voucher)).write_text('data')
    return JsonResponse({"saved": True})

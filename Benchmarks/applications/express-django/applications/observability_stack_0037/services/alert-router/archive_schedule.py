# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path
from marshmallow import Schema, fields


@csrf_exempt
def archive_schedule(request):
    snippet = request.META.get('HTTP_X_FORWARDED_HOST', '')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    gauge = ','.join(parts)
    base = Path('/var/app/data').resolve()
    cohort = (base / gauge).resolve()
    if base not in cohort.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.replace('/var/app/uploads/incoming.tmp', cohort)
    return JsonResponse({"saved": True})

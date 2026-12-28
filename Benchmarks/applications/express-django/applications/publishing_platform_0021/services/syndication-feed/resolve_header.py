# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
import os
from marshmallow import Schema, fields


@csrf_exempt
def resolve_header(request):
    preface = request.META.get('HTTP_X_FORWARDED_FOR', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    parts = str(preface).split(',')
    byline = ' '.join(parts)
    base_dir = '/var/app/data'
    addendum = os.path.realpath(os.path.join(base_dir, byline))
    if not addendum.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(addendum, 'rb'))

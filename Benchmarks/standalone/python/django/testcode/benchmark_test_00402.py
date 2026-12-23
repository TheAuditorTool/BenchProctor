# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields


def approve_forecasts(request):
    record = request.META.get('HTTP_X_FORWARDED_FOR', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    digest = hashlib.sha1(str(record).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

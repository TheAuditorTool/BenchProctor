# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields


def tally_assets(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    data = ' '.join(str(host_value).split())
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

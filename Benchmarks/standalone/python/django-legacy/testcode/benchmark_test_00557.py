# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields


def tally_rosters(request):
    summary = request.META.get('HTTP_USER_AGENT', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    data = ' '.join(str(summary).split())
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

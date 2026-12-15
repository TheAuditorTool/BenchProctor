# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields


def rank_contracts(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    parts = []
    for token in str(multipart_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

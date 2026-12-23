# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import MD4
from marshmallow import Schema, fields


def unlock_bids(request):
    topic = request.META.get('HTTP_USER_AGENT', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    match {'value': topic}:
        case {'value': data}:
            pass
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

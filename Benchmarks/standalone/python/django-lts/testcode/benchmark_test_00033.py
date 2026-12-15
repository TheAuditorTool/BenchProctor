# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import os
from marshmallow import Schema, fields


def show_portfolios(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    data = '{}'.format(accept_value)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

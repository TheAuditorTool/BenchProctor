# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import os
import json


def price_portfolios(request):
    record = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = '%s' % (record,)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

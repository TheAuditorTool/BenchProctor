# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def summarize_addresses(request):
    listing = request.body.decode('utf-8')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    match {'value': listing}:
        case {'value': data}:
            pass
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

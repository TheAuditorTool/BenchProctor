# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def batch_bids(request):
    clause = request.META.get('HTTP_REFERER', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = ','.join(map(str.strip, str(clause).split(',')))
    eval(str(data))
    return JsonResponse({"saved": True})

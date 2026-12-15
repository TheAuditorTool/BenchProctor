# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def estimate_plans(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    parts = str(referer_value).split(',')
    data = ' '.join(parts)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

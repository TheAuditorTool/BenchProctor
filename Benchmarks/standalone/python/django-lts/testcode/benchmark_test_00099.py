# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from pydantic import create_model
from django.contrib.auth.models import User


def detail_batches(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    try:
        _coerced = int(basic_user)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    processed = _coerced
    matches = len(User.objects.raw('SELECT * FROM auth_user WHERE id = ' + str(processed)))
    return JsonResponse({'matches': matches}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


def extend_units(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = '%s' % (origin_value,)
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    processed = target
    resp = HttpResponse(status=302)
    resp['Location'] = str(processed)
    return resp

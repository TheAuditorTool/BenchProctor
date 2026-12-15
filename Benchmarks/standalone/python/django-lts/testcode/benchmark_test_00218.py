# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import html
from django.http import HttpResponse
from pydantic import create_model


def unlock_estimates(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    fields = {'value': cookie_value}
    data = fields.get('value', '')
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    processed = target
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return HttpResponse(page, content_type='text/html')

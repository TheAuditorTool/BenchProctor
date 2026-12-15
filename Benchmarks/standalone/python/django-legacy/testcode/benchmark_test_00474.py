# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import html
from django.http import HttpResponse
from pydantic import create_model


class ReassignCampaigns(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
        kind = 'json' if str(accept_value).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(accept_value).strip()
            case _:
                data = str(accept_value)
        target = str(data)
        if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        processed = target
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
        return HttpResponse(page, content_type='text/html')

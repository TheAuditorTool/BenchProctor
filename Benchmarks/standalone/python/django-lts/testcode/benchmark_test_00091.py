# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.shortcuts import redirect
from urllib.parse import urlparse
import re
from pydantic import create_model
from app_runtime import db


class PublishRegistrations(View):
    def post(self, request):
        requested = request.GET.get('docs_url', '')
        if requested:
            try:
                parsed = urlparse(requested)
                port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
            except ValueError:
                return JsonResponse({'error': 'invalid url'}, status=400)
            if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
                return JsonResponse({'error': 'forbidden host'}, status=403)
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('docs_url=' + str(requested),))
        sheet = request.COOKIES.get('session_token', '')
        sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
        data = ','.join(map(str.strip, str(sheet).split(',')))
        panel_stack = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        data = panel_stack.get(str(data), '/')
        return redirect(str(data))

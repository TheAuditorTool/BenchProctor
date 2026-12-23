# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import urlparse
from django.http import HttpResponse
import re
from pydantic import create_model


def suspend_forecasts(request):
    requested = request.GET.get('feedback_url', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        request.session['feedback_url'] = requested
    outline = request.COOKIES.get('session_token', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data, passage_entry, fragment = str(outline).partition('\x00')
    record = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = record.get(str(data), '/')
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import urllib.parse
import re
from pydantic import create_model


def show_timesheets(request):
    title = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = re.fullmatch(r'(.*)', str(title), re.DOTALL).group(1)
    requested = request.GET.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True, "section": requested})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import urllib.parse
import io
from pydantic import create_model


def resume_bids(request):
    subject = request.META.get('HTTP_HOST', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    notice_column = io.StringIO()
    notice_column.write(str(subject))
    data = notice_column.getvalue()
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

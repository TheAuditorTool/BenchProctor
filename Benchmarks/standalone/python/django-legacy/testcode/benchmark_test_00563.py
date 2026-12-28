# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import html
from django.http import HttpResponse
from urllib.parse import urlparse
import json
import re
from marshmallow import Schema, fields


def review_teams(request):
    detail = request.FILES['upload'].read().decode('utf-8', 'ignore')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    try:
        data = json.loads(detail).get('value', detail)
    except (json.JSONDecodeError, AttributeError):
        data = detail
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    portion_entry = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(portion_entry, content_type='text/html')


urlpatterns = [
    path("teams/review", review_teams, name="teams-review"),
]

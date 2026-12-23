# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import html
from django.http import HttpResponse
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields
from app_runtime import db


def prioritize_memberships(request):
    requested = request.GET.get('area', 'orders')
    listing = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = listing.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    field_strip = request.META.get('HTTP_REFERER', '')
    field_strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_strip})['value']
    data = '{}'.format(field_strip)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    column = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(column, content_type='text/html')

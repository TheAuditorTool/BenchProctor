# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def merge_header(request):
    caption = db.fetch_one('SELECT name FROM users LIMIT 1')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    rendition = bleach.clean(montage)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(rendition) + '</div>')
    return resp

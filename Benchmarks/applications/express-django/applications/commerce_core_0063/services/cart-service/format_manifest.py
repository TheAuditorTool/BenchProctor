# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


@csrf_exempt
def format_manifest(request):
    snippet = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    voucher = ','.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(voucher)})), '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

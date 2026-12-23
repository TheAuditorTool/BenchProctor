# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def collect_membership(request):
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(note).split(',')
    summary = ' '.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(summary) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

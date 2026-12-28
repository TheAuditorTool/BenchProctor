# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def merge_window(request):
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    rendition = '%s' % (passage,)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(rendition) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

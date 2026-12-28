# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import markdown
import bleach
from app_runtime import db


@csrf_exempt
def reconcile_delivery(request):
    headline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    bulletin = ' '.join(str(headline).split())
    bulletin = bleach.clean(markdown.markdown(bulletin))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(bulletin) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

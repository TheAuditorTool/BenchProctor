# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def reconcile_window(request):
    blurb = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    restock = ' '.join(str(blurb).split())
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(restock) + '</div>')
    return resp

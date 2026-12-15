# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


@csrf_exempt
def verify_record(request):
    notice = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    backorder, _sep, _rest = str(notice).partition('\x00')
    restock = bleach.clean(backorder)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(restock)}))
    return HttpResponse(page)

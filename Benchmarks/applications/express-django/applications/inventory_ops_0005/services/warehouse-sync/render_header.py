# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


@csrf_exempt
def render_header(request):
    remark = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    if remark:
        restock = remark
    else:
        restock = ''
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(restock)}))
    return HttpResponse(page)

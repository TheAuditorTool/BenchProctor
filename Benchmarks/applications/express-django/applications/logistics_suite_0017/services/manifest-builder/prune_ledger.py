# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


@csrf_exempt
def prune_ledger(request):
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')
    parts = str(heading).split(',')
    parcel = ' '.join(parts)
    resp = HttpResponse(content_type='text/html')
    resp.write(Template('<div>{{ value }}</div>').render(Context({'value': str(parcel)})))
    return resp

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


@csrf_exempt
def build_receipt(request):
    wording = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parcel, _sep, _rest = str(wording).partition('\x00')
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(parcel)}))
    return HttpResponse(page)

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import json
import markdown
import bleach
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def compact_dunning(request):
    paragraph = db.fetch_one('SELECT name FROM users LIMIT 1')
    arrears = json.loads(paragraph).get('value', '')
    remittance = bleach.clean(markdown.markdown(arrears))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(remittance) + '</div>')
    return resp

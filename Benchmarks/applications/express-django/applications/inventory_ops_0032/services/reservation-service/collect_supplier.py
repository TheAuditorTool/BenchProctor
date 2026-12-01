# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import json
import markdown
import bleach
from django.http import HttpResponse


@csrf_exempt
def collect_supplier(request):
    preface = request.body.decode('utf-8')
    backorder = json.loads(preface).get('value', '')
    restock = bleach.clean(markdown.markdown(backorder))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(restock) + '</div>')
    return resp

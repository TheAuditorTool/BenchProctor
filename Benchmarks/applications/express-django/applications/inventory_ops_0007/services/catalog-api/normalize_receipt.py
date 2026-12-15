# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import json
import bleach


@csrf_exempt
def normalize_receipt(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    parts = str(notice).split(',')
    backorder = ' '.join(parts)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(backorder))
    return HttpResponse(page, content_type='text/html')

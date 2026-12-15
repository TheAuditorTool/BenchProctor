# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import json
import lxml.html
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def format_decision(request):
    notice = request.body.decode('utf-8')
    verdict = json.loads(notice).get('value', '')
    fragment = lxml.html.fragment_fromstring(Template('<div>{{ value }}</div>').render(Context({'value': str(verdict)})), create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')

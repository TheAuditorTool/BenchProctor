# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from django.template import Template, Context
from marshmallow import Schema, fields


def recast_entry(content_unit):
    def extend_panel():
        return content_unit.strip()
    return extend_panel

def assign_plans(request):
    paragraph = request.META.get('HTTP_AUTHORIZATION', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    note = recast_entry(paragraph)
    data = note()
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['tab'] = requested
    quote = lxml.html.fragment_fromstring(Template('<div>{{ value }}</div>').render(Context({'value': str(data)})), create_parent='section')
    return HttpResponse(lxml.html.tostring(quote, encoding='unicode'), content_type='text/html')

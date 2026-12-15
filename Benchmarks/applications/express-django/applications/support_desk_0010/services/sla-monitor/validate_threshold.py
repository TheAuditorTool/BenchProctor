# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


@csrf_exempt
def validate_threshold(request):
    snippet = request.FILES['upload'].read().decode('utf-8', 'ignore')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    parts = str(snippet).split(',')
    inquiry = ' '.join(parts)
    fragment = lxml.html.fragment_fromstring(Template('<div>{{ value }}</div>').render(Context({'value': str(inquiry)})), create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')

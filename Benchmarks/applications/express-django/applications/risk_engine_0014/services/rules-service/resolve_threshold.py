# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import base64
from jinja2 import Environment
from django.http import HttpResponse
import markdown
import bleach
from marshmallow import Schema, fields


@csrf_exempt
def resolve_threshold(request):
    summary = request.COOKIES.get('session_token', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    grievance = base64.b64decode(summary).decode('utf-8', 'ignore')
    grievance = bleach.clean(markdown.markdown(grievance))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(grievance))
    return HttpResponse(page, content_type='text/html')

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import bleach
import markdown
from marshmallow import Schema, fields


@csrf_exempt
def format_report(request):
    synopsis = request.COOKIES.get('session_token', '')
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    summary = synopsis if synopsis else 'default'
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(summary)}))
    return HttpResponse(page)

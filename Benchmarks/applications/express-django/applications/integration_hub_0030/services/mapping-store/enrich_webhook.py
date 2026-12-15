# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


@csrf_exempt
def enrich_webhook(request):
    phrase = request.META.get('HTTP_AUTHORIZATION', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    def normalize(value):
        return value.strip()
    handshake = normalize(phrase)
    paragraph = bleach.clean(markdown.markdown(handshake))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(paragraph)}))
    return HttpResponse(page)

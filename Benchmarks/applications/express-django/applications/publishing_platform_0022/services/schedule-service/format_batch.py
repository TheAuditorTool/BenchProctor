# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse
from marshmallow import Schema, fields


@csrf_exempt
def format_batch(request):
    notice = request.META.get('HTTP_AUTHORIZATION', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    strip_value = lambda v: v.strip()
    addendum = strip_value(notice)
    byline = bleach.clean(markdown.markdown(addendum))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(byline) + '</div>')
    return resp

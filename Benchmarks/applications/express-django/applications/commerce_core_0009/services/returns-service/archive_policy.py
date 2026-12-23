# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import bleach
import markdown
from marshmallow import Schema, fields


@csrf_exempt
def archive_policy(request):
    paragraph = request.META.get('HTTP_AUTHORIZATION', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    if paragraph:
        backorder = paragraph
    else:
        backorder = ''
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(backorder) + '</div>')
    return resp

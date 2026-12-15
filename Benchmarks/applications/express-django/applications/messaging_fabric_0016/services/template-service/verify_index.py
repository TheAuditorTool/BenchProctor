# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from urllib.parse import unquote
import lxml.html
from django.http import HttpResponse
import markdown
import bleach
from marshmallow import Schema, fields


@csrf_exempt
def verify_index(request):
    transcript = request.COOKIES.get('session_token', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    bulletin = unquote(transcript)
    caption = bleach.clean(markdown.markdown(bulletin))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(caption) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')

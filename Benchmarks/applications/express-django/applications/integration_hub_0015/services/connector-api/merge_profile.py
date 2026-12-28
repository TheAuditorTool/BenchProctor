# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def merge_profile(request):
    note = request.META.get('HTTP_X_FORWARDED_HOST', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    strip_value = lambda v: v.strip()
    handshake = strip_value(note)
    handshake = bleach.clean(markdown.markdown(handshake))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(handshake) + '</div>')
    return resp

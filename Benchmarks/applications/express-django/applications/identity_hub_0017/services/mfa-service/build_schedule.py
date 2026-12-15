# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse


@csrf_exempt
def build_schedule(request):
    notice = request.META.get('HTTP_REFERER', '')
    if notice:
        persona = notice
    else:
        persona = ''
    subject = bleach.clean(markdown.markdown(persona))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(subject) + '</div>')
    return resp

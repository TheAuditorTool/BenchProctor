# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import markdown
import bleach
import json


@csrf_exempt
def summarize_bundle(request):
    transcript = json.loads(request.body or b'{}').get('payload', '')
    persona = transcript if transcript else 'default'
    handshake = bleach.clean(markdown.markdown(persona))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(handshake) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from urllib.parse import unquote
from jinja2 import Environment
from django.http import HttpResponse
import markdown
import bleach


@csrf_exempt
def export_manifest(request, path_param):
    summary = request.path.split('/')[-1]
    handshake = unquote(summary)
    handshake = bleach.clean(markdown.markdown(handshake))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(handshake))
    return HttpResponse(page, content_type='text/html')

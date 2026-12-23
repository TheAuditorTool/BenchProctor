# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import markdown
import bleach


@csrf_exempt
def rotate_schedule(request):
    footnote = request.META.get('HTTP_ACCEPT', '')
    consignment = ' '.join(str(footnote).split())
    consignment = bleach.clean(markdown.markdown(consignment))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(consignment))
    return HttpResponse(page, content_type='text/html')

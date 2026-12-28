# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import html


@csrf_exempt
def rotate_index(request, path_param):
    notice = request.path.split('/')[-1]
    remittance, _sep, _rest = str(notice).partition('\x00')
    remittance = html.escape(remittance)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(remittance))
    return HttpResponse(page, content_type='text/html')

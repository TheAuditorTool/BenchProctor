# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse


@csrf_exempt
def enrich_header(request):
    tagline = (request.POST.getlist('tags') or [''])[0]
    if tagline:
        parcel = tagline
    else:
        parcel = ''
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(parcel))
    return HttpResponse(page, content_type='text/html')

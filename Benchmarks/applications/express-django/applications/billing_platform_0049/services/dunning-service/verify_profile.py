# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import bleach


@csrf_exempt
def verify_profile(request):
    citation = request.META.get('HTTP_USER_AGENT', '')
    def normalize(value):
        return value.strip()
    dunning = normalize(citation)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(dunning) + '</div>')
    return resp

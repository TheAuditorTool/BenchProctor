# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def publish_threshold(request):
    headline = request.GET.get('id', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    verdict = str(headline).replace('\x00', '')
    verdict = bleach.clean(verdict)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(verdict) + '</div>')
    return resp

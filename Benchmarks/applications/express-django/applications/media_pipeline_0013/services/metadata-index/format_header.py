# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def format_header(request):
    synopsis = request.META.get('HTTP_X_FORWARDED_HOST', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    montage = str(synopsis).replace('\x00', '')
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(montage) + '</div>')
    return resp

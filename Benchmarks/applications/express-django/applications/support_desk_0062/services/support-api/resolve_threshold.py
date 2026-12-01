# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def resolve_threshold(request):
    blurb = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    inquiry = blurb if blurb else 'default'
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(inquiry) + '</div>')
    return resp

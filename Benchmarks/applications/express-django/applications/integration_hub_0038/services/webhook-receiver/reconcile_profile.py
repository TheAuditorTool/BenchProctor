# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse


@csrf_exempt
def reconcile_profile(request):
    passage = request.META.get('HTTP_AUTHORIZATION', '')
    def normalize(value):
        return value.strip()
    handshake = normalize(passage)
    caption = bleach.clean(handshake)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(caption) + '</div>')
    return resp

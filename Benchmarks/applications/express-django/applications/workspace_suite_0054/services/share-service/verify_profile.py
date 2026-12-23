# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from urllib.parse import unquote
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import html


@csrf_exempt
def verify_profile(request):
    blurb = request.META.get('HTTP_REFERER', '')
    wording = unquote(blurb)
    wording = html.escape(wording)
    return HttpResponse(mark_safe('<div>' + str(wording) + '</div>'))

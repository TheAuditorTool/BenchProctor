# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import html


@csrf_exempt
def compact_threshold(request):
    subtitle = request.body.decode('utf-8')
    subtitle = html.escape(subtitle)
    return HttpResponse(mark_safe('<div>' + str(subtitle) + '</div>'))

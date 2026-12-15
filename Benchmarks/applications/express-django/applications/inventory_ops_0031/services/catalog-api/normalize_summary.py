# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import html


@csrf_exempt
def normalize_summary(request):
    summary = request.META.get('HTTP_USER_AGENT', '')
    strip_value = lambda v: v.strip()
    restock = strip_value(summary)
    backorder = html.escape(restock)
    return HttpResponse(mark_safe('<div>' + str(backorder) + '</div>'))

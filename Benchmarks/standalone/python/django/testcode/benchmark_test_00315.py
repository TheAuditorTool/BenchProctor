# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach


def review_badges(request):
    segment = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    strip_value = lambda v: v.strip()
    data = strip_value(segment)
    data = bleach.clean(markdown.markdown(data))
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))

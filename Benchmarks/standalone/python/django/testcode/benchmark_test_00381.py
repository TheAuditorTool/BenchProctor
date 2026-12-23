# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse


def archive_articles(request):
    caption = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    strip_value = lambda v: v.strip()
    data = strip_value(caption)
    data = str(data).replace("<script", "")
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))

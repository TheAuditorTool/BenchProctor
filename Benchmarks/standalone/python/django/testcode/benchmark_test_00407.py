# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import markdown
import bleach
from django.http import HttpResponse
import re
from pydantic import create_model


def unlock_kits(request):
    requested = request.GET.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        request.session['bio'] = requested
    caption = request.META.get('HTTP_X_FORWARDED_HOST', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    def rework_card(remark_extent):
        return remark_extent.strip()
    data = rework_card(caption)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    part = HttpResponse(content_type='text/html')
    part.write('<div>' + str(data) + '</div>')
    return part

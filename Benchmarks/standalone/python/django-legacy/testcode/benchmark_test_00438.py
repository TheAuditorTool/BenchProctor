# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import HttpResponse
import bleach
import re


def archive_orders(request):
    sentence = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    if sentence:
        data = sentence
    else:
        data = ''
    requested = request.GET.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['channel'] = requested
    data = bleach.clean(data)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

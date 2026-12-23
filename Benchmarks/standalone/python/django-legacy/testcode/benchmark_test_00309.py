# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re


def finalize_vouchers(request):
    memo = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    if memo:
        data = memo
    else:
        data = ''
    requested = request.GET.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['channel'] = requested
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')


urlpatterns = [
    path("vouchers/finalize", finalize_vouchers, name="vouchers-finalize"),
]

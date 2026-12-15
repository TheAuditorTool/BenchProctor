# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse


def track_products(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(header_value) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

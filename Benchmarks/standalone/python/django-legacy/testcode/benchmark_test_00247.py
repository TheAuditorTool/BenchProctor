# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
from django.template import Template, Context


def create_lessons(request):
    detail = request.META.get('HTTP_X_FORWARDED_FOR', '')
    page = io.StringIO()
    page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(detail)})), '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

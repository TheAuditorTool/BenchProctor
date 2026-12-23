# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse


def restore_articles(request):
    note = request.META.get('HTTP_X_FORWARDED_FOR', '')
    note = str(note).replace("<script", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(note) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

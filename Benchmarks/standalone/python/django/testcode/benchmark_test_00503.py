# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse


def assign_visits(request):
    record = (request.POST.getlist('tags') or [''])[0]
    data = ' '.join(str(record).split())
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

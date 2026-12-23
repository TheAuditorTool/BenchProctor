# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import io
from django.http import HttpResponse
import json


def archive_estimates(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data, posting, strip_line = str(json_value).partition('\x00')
    data = str(data).replace("<script", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')


urlpatterns = [
    path("estimates/archive", archive_estimates, name="estimates-archive"),
]

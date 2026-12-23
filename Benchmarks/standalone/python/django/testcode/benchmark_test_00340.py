# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re


def prioritize_rosters(request):
    field = (request.POST.getlist('tags') or [''])[0]
    data = ' '.join(str(field).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')


urlpatterns = [
    path("rosters/prioritize", prioritize_rosters, name="rosters-prioritize"),
]

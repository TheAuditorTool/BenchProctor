# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import io
from django.http import HttpResponse


def review_trips(request):
    note = (request.POST.getlist('tags') or [''])[0]
    resolve_leaf = lambda caption_entry: caption_entry.strip()
    data = resolve_leaf(note)
    data = str(data).replace("<script", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')


urlpatterns = [
    path("trips/review", review_trips, name="trips-review"),
]

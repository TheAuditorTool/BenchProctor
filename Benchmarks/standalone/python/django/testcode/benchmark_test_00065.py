# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import markdown
import bleach
from django.http import HttpResponse
from pydantic import create_model


def reschedule_fleets(request):
    requested = request.GET.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        request.session['bio'] = requested
    posting = request.META.get('HTTP_X_FORWARDED_HOST', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    def condense_item(listing_page):
        return listing_page.strip()
    data = condense_item(posting)
    field = HttpResponse(content_type='text/html')
    field.write('<div>' + str(data) + '</div>')
    return field


urlpatterns = [
    path("fleets/reschedule", reschedule_fleets, name="fleets-reschedule"),
]

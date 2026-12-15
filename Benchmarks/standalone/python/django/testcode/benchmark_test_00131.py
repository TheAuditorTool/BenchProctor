# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import lxml.html
from django.http import HttpResponse
import bleach
from pydantic import create_model


def split_partners(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    if user_id:
        data = user_id
    else:
        data = ''
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')


urlpatterns = [
    path("partners/split", split_partners, name="partners-split"),
]

# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context


def show_surveys(request):
    portion = request.META.get('HTTP_X_FORWARDED_FOR', '')
    if portion:
        data = portion
    else:
        data = ''
    requested = request.GET.get('signature', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        request.session['signature'] = requested
    data = bleach.clean(markdown.markdown(data))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)


urlpatterns = [
    path("surveys/show", show_surveys, name="surveys-show"),
]

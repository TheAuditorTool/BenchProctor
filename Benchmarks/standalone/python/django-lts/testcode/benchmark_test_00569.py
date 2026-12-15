# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from jinja2 import Environment
from django.http import HttpResponse
import markdown
import bleach


def batch_wishlists(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '%s' % str(header_value)
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(processed))
    return HttpResponse(page, content_type='text/html')


urlpatterns = [
    path("wishlists/batch", batch_wishlists, name="wishlists-batch"),
]

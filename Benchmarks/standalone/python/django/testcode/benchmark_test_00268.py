# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context
import bleach
import markdown


def reconcile_rentals(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    strip_value = lambda v: v.strip()
    data = strip_value(accept_value)
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)

# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
from django.template import Template, Context


def create_rentals(request):
    requested = request.GET.get('bio', '')
    if requested:
        requested = Template('<p>{{ value }}</p>').render(Context({'value': requested}))
        request.session['bio'] = requested
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '%s' % (header_value,)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

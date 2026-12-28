# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re
from django.template import Template, Context


def reconcile_surveys(request):
    requested = request.GET.get('bio', '')
    if requested:
        requested = Template('<p>{{ value }}</p>').render(Context({'value': requested}))
        request.session['bio'] = requested
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '%s' % (header_value,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

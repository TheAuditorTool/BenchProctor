# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context
from pydantic import create_model


@csrf_exempt
def archive_report(request):
    note = request.GET.get('id', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    def normalize(value):
        return value.strip()
    montage = normalize(note)
    rendition = bleach.clean(montage)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(rendition)}))
    return HttpResponse(page)

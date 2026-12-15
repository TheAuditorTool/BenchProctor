# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
from django.template import Template, Context
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_threshold(request):
    phrase = request.META.get('HTTP_X_FORWARDED_HOST', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    reader = make_reader(phrase)
    addendum = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", addendum):
        return JsonResponse({'error': 'forbidden'}, status=400)
    byline = addendum
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(byline)}))
    return HttpResponse(page)

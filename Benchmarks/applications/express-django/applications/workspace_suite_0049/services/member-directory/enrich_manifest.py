# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def enrich_manifest(request):
    synopsis = request.COOKIES.get('session_token', '')
    transcript = synopsis if synopsis else 'default'
    footnote = bleach.clean(transcript)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(footnote)}))
    return HttpResponse(page)

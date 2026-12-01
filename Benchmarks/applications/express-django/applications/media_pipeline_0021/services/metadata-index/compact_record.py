# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def compact_record(request):
    citation = request.COOKIES.get('session_token', '')
    strip_value = lambda v: v.strip()
    montage = strip_value(citation)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", montage):
        return JsonResponse({'error': 'forbidden'}, status=400)
    rendition = montage
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(rendition)}))
    return HttpResponse(page)

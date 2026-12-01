# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
import re


@csrf_exempt
def validate_threshold(request):
    preface = request.GET.get('id', '')
    handshake = ' '.join(str(preface).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    paragraph = handshake
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(paragraph)}))
    return HttpResponse(page)

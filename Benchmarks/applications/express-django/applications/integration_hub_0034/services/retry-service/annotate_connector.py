# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def annotate_connector(request):
    heading = request.META.get('HTTP_USER_AGENT', '')
    handshake = heading if heading else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = handshake
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(caption)}))
    return HttpResponse(page)

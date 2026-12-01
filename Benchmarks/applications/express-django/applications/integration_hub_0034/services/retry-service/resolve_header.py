# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def resolve_header(request):
    heading = request.GET.get('id', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(handshake)}))
    return HttpResponse(page)

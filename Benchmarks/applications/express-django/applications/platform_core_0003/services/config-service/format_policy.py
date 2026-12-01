# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def format_policy(request):
    excerpt = request.GET.get('id', '')
    persona, _sep, _rest = str(excerpt).partition('\x00')
    with open('/var/app/data/' + str(persona), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def prune_ledger(request):
    footnote = request.META.get('HTTP_USER_AGENT', '')
    bulletin, _sep, _rest = str(footnote).partition('\x00')
    memo = bleach.clean(bulletin)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(memo)}))
    return HttpResponse(page)

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def prune_snapshot(request):
    notice = request.body.decode('utf-8')
    memo = notice.decode('utf-8', 'ignore') if isinstance(notice, bytes) else notice
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(memo)}))
    return HttpResponse(page)

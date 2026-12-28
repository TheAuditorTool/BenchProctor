# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from django.template import Template, Context
from pydantic import create_model


@csrf_exempt
def prune_schedule(request):
    excerpt = request.GET.get('id', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    if excerpt:
        consignment = excerpt
    else:
        consignment = ''
    page = io.StringIO()
    page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(consignment)})), '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

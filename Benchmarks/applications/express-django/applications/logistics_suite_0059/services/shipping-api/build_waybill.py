# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def build_waybill(request, path_param):
    phrase = request.path.split('/')[-1]
    consignment = '%s' % (phrase,)
    page = io.StringIO()
    page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(consignment)})), '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')

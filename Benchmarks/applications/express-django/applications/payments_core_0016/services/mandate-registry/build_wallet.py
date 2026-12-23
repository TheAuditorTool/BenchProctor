# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def build_wallet(request):
    passage = request.body.decode('utf-8')
    if passage:
        remittance = passage
    else:
        remittance = ''
    return HttpResponse(Template('{{ value }}').render(Context({'value': remittance})))

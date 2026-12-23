# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def collect_ledger(request):
    preface = request.body.decode('utf-8')
    inquiry = preface.decode('utf-8', 'ignore') if isinstance(preface, bytes) else preface
    return HttpResponse(Template('{{ value }}').render(Context({'value': inquiry})))

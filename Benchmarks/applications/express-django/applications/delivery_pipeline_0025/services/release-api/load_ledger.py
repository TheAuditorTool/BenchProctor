# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def load_ledger(request):
    note = request.POST.get('field', '')
    if note:
        footnote = note
    else:
        footnote = ''
    return HttpResponse(Template('{{ value }}').render(Context({'value': footnote})))

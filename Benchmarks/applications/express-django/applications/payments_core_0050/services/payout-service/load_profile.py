# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def load_profile(request):
    wording = request.body.decode('utf-8')
    ledger = str(wording).replace('\x00', '')
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(ledger)}))
    return HttpResponse(page)

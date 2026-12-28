# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def normalize_ledger(request):
    notice = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    pending = list(str(notice).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    memo = ','.join(collected)
    with open('/var/app/data/' + str(memo), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)

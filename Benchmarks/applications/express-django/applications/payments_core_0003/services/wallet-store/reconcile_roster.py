# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def reconcile_roster(request):
    notice = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    remittance = RequestPayload(notice).value
    allowed = {'config.json', 'index.html', 'readme.md'}
    if remittance not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    ledger = '/var/app/data/' + remittance
    stream = io.FileIO(ledger)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

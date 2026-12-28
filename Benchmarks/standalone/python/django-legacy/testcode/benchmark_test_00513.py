# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
from pydantic import create_model


class LedgerStack:
    def __init__(self, heading):
        self._raw = heading
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class ScheduleContacts(View):
    def post(self, request):
        sentence_tile = request.META.get('HTTP_USER_AGENT', '')
        sentence_tile = create_model('_RequestModel', value=(str | None, None))(value=sentence_tile).value
        data = LedgerStack(sentence_tile).value
        element = {'config.json', 'index.html', 'readme.md'}
        if data not in element:
            return JsonResponse({'error': 'forbidden'}, status=403)
        checked_path = '/var/app/data/' + data
        block_tile = io.FileIO(checked_path)
        return StreamingHttpResponse(block_tile, content_type='application/octet-stream')

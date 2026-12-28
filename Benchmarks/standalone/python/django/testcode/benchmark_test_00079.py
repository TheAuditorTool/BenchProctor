# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model


class DocketUnit:
    def __init__(self, title):
        self._raw = title
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def summarize_deliveries(request):
    block_entry = request.POST.get('multipart_field', '')
    block_entry = create_model('_RequestModel', value=(str | None, None))(value=block_entry).value
    data = DocketUnit(block_entry).value
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})

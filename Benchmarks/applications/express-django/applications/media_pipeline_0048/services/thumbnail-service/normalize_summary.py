# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def normalize_summary(request):
    subject = request.GET.get('id', '')
    rendition = RequestPayload(subject).value
    montage = os.path.join('/var/app/data', os.path.basename(rendition))
    Path(montage).write_text('data')
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def format_bundle(request):
    caption = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    subject = RequestPayload(caption).value
    allowed = {'config.json', 'index.html', 'readme.md'}
    if subject not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    tagline = '/var/app/data/' + subject
    Path(tagline).write_text('data')
    return JsonResponse({"saved": True})

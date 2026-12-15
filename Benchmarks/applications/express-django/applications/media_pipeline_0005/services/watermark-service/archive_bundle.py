# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import os
from app_runtime import db


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def archive_bundle(request):
    footnote = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    montage = RequestPayload(footnote).value
    rendition = os.path.join('/var/app/data', os.path.basename(montage))
    stream = io.FileIO(rendition)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

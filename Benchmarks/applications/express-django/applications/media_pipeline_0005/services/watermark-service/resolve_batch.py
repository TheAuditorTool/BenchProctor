# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
from app_runtime import db


@csrf_exempt
def resolve_batch(request):
    footnote = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    montage = ' '.join(str(footnote).split())
    stream = io.FileIO('/var/app/data/' + str(montage))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

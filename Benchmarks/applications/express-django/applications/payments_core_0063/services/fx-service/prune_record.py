# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import os
from app_runtime import db


@csrf_exempt
def prune_record(request):
    transcript = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    ledger = '%s' % (transcript,)
    base_dir = '/var/app/data'
    remittance = os.path.realpath(os.path.join(base_dir, ledger))
    if not remittance.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    stream = io.FileIO(remittance)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

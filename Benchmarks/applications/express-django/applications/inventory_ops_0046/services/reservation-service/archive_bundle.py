# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from urllib.parse import unquote
import io
from django.http import StreamingHttpResponse
import os
from pydantic import create_model


@csrf_exempt
def archive_bundle(request):
    snippet = request.COOKIES.get('session_token', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    restock = unquote(snippet)
    backorder = os.path.join('/var/app/data', os.path.basename(restock))
    stream = io.FileIO(backorder)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

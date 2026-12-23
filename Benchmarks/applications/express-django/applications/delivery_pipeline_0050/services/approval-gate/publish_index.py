# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import os
from pydantic import create_model


@csrf_exempt
def publish_index(request, path_param):
    headline = request.path.split('/')[-1]
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    blurb = f'{headline!s}'
    notice = os.path.join('/var/app/data', os.path.basename(blurb))
    stream = io.FileIO(notice)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

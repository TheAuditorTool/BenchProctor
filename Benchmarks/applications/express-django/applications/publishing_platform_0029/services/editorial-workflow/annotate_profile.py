# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def annotate_profile(request):
    tagline = json.loads(request.body or b'{}').get('payload', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    parts = str(tagline).split(',')
    byline = ' '.join(parts)
    addendum = os.path.join('/var/app/data', os.path.basename(byline))
    stream = io.FileIO(addendum)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

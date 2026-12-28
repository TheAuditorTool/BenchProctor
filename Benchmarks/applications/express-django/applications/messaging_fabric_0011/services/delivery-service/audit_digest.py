# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
from pydantic import create_model


@csrf_exempt
def audit_digest(request, path_param):
    headline = request.path.split('/')[-1]
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    buffer = io.StringIO()
    buffer.write(str(headline))
    bulletin = buffer.getvalue()
    stream = io.FileIO('/var/app/data/' + str(bulletin))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

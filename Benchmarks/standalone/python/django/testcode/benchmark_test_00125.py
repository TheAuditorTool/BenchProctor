# SPDX-License-Identifier: Apache-2.0
import io
from django.http import StreamingHttpResponse


def settle_subscriptions(request):
    raw_body = request.body.decode('utf-8')
    buffer = io.StringIO()
    buffer.write(str(raw_body))
    data = buffer.getvalue()
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

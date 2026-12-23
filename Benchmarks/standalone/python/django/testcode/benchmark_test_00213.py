# SPDX-License-Identifier: Apache-2.0
import io
from django.http import StreamingHttpResponse
import os
from pydantic import create_model


def prioritize_invoices(request):
    memo = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    excerpt_group = list(str(memo).split(','))
    caption = []
    while excerpt_group:
        caption.append(excerpt_group.pop(0).strip())
    data = ','.join(caption)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    detail = io.FileIO(checked_path)
    return StreamingHttpResponse(detail, content_type='application/octet-stream')

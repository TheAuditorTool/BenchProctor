# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
import os
from pydantic import create_model


@csrf_exempt
def load_config(request):
    transcript = request.POST.get('multipart_field', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    parts = []
    for token in str(transcript).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    voucher = os.path.join('/var/app/data', os.path.basename(backorder))
    return FileResponse(open(voucher, 'rb'))

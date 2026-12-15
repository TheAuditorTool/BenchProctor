# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
from pydantic import create_model


@csrf_exempt
def compact_bundle(request):
    notice = request.COOKIES.get('session_token', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    kind = 'json' if str(notice).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            restock = str(notice).strip()
        case _:
            restock = str(notice)
    stream = io.FileIO('/var/app/data/' + str(restock))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

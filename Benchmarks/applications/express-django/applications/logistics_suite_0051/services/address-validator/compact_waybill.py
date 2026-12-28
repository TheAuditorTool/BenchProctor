# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
from pydantic import create_model


@csrf_exempt
def compact_waybill(request):
    caption = request.META.get('HTTP_REFERER', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    entries = {'value': caption}
    consignment = entries.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", consignment):
        return JsonResponse({'error': 'forbidden'}, status=400)
    stream = io.FileIO('/var/app/data/' + str(consignment))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

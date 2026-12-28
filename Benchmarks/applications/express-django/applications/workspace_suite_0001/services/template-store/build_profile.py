# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
from pydantic import create_model


@csrf_exempt
def build_profile(request):
    passage = request.META.get('HTTP_REFERER', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    heading = ' '.join(str(passage).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    stream = io.FileIO('/var/app/data/' + str(heading))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

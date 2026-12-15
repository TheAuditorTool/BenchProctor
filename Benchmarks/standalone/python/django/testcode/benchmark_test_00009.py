# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import FileResponse
import re
from pydantic import create_model


def close_vendors(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    parts = []
    for token in str(referer_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    return FileResponse(open('/var/app/data/' + str(processed), 'rb'))

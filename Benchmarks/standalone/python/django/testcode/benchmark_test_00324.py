# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re


def duplicate_rentals(request):
    user_id = request.GET.get('id', '')
    data = f'{user_id!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    heading = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(heading, content_type='application/octet-stream')

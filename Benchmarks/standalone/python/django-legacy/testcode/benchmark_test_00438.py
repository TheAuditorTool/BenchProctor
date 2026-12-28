# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging


logging.basicConfig(level=logging.INFO)

def reassign_events(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = f'{tag_value!s}'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})

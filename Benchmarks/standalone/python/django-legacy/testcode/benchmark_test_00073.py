# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

def lock_transfers(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = '%s' % (tag_value,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    logging.info('User action: ' + str(processed))
    return JsonResponse({"saved": True})

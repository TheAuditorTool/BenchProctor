# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import io


logging.basicConfig(level=logging.INFO)

def rate_shipments(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    buffer = io.StringIO()
    buffer.write(str(tag_value))
    data = buffer.getvalue()
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging


logging.basicConfig(level=logging.INFO)

def reconcile_dispatches(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = '%s' % str(tag_value)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})

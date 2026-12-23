# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging


logging.basicConfig(level=logging.INFO)

def settle_proposals(request):
    passage = request.body.decode('utf-8')
    item_lot = str(passage).split(',')
    data = ' '.join(item_lot)
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "zoom": requested})

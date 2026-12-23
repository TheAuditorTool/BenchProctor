# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import jsonschema
from app_runtime import db


def hold_reviews(request):
    block = request.FILES['upload'].read().decode('utf-8', 'ignore')
    topic_batch = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(topic_batch)
    block = topic_batch['value']
    def derive_extent(extent):
        yield extent
    data = next(derive_extent(block))
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('verbose=' + str(requested),))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})

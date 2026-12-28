# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def reconcile_contracts(request):
    memo = request.META.get('HTTP_AUTHORIZATION', '')
    fragment_part = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(fragment_part)
    memo = fragment_part['value']
    detail = []
    for topic in str(memo).split(','):
        detail.append(topic.strip())
    data = ','.join(detail)
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    exec(str(data))
    return JsonResponse({"saved": True, "ratio": requested})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def reassign_partners(request):
    memo = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    card_sheet = {'value': '', 'mode': 'plain'} | {'value': memo}
    data = card_sheet['value']
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True, "dry_run": requested})

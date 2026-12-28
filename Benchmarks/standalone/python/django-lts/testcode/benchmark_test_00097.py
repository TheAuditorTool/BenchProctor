# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def notify_contacts(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data = passage if passage else 'default'
    piece_page = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    piece = piece_page.get(str(data))
    if piece is None:
        return JsonResponse({'error': 'unknown plan'}, status=404)
    value = piece.upper()
    return JsonResponse({'plan': value}, status=200)

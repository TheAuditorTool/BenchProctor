# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
import jwt


def duplicate_addresses(request):
    clause = request.FILES['upload'].read().decode('utf-8', 'ignore')
    draft_card = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(draft_card)
    clause = draft_card['value']
    data = '{}'.format(clause)
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def list_quotes(request):
    chunk = request.META.get('HTTP_AUTHORIZATION', '')
    field_column = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(field_column)
    chunk = field_column['value']
    def derive_field(page):
        yield page
    data = next(derive_field(chunk))
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    exec(str(data))
    return JsonResponse({"saved": True, "sort": requested})

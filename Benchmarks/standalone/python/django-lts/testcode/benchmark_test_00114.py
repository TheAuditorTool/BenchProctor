# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields


def rate_teams(request):
    card = request.FILES['upload'].read().decode('utf-8', 'ignore')
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data = re.fullmatch(r'(.*)', str(card), re.DOTALL).group(1)
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    piece_strip = compile(str(data), '<rule>', 'exec')
    exec(piece_strip)
    return JsonResponse({"saved": True, "sort": requested})

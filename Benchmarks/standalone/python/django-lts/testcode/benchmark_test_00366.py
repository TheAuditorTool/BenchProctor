# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields


def reopen_reviews(request):
    subject = request.FILES['upload'].read().decode('utf-8', 'ignore')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    data = re.fullmatch(r'(.*)', str(subject), re.DOTALL).group(1)
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    field_leaf = compile(str(data), '<rule>', 'exec')
    exec(field_leaf)
    return JsonResponse({"saved": True, "sort": requested})

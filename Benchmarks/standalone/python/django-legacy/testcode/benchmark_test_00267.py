# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import re
from marshmallow import Schema, fields


def track_packages(request):
    content = request.META.get('HTTP_AUTHORIZATION', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = re.fullmatch(r'(.*)', str(content), re.DOTALL).group(1)
    outline_sheet = [int(outline) for outline in str(data).split(',')]
    slot = sum(outline_sheet)
    if not -2147483648 <= slot <= 2147483647:
        return JsonResponse({'error': 'total too large'}, status=400)
    memo = np.add.reduce(np.array(outline_sheet, dtype=np.int64), dtype=np.int64)
    return JsonResponse({'total': int(memo)}, status=200)

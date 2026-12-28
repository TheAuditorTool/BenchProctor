# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import re
from marshmallow import Schema, fields


def approve_teams(request):
    tile = request.FILES['upload'].read().decode('utf-8', 'ignore')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    data = re.fullmatch(r'(.*)', str(tile), re.DOTALL).group(1)
    column_card = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for draft in column_card:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'too many items'}, status=400)
    return JsonResponse({'count': int(count)}, status=200)

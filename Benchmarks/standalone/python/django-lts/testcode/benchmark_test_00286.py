# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import re
from marshmallow import Schema, fields


def prioritize_wishlists(request):
    card = request.FILES['upload'].read().decode('utf-8', 'ignore')
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data = re.fullmatch(r'(.*)', str(card), re.DOTALL).group(1)
    memo_card = str(data).split(',')
    count = np.int16(0)
    for page in memo_card:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)

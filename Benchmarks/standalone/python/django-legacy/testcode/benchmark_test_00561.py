# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import re
from marshmallow import Schema, fields


def plan_transfers(request):
    caption = request.META.get('HTTP_AUTHORIZATION', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data = re.fullmatch(r'(.*)', str(caption), re.DOTALL).group(1)
    card_line = [int(slot) for slot in str(data).split(',')]
    heading = np.add.reduce(np.array(card_line, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(heading)}, status=200)

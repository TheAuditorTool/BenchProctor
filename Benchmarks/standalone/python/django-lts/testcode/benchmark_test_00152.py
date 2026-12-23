# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def hold_terms(request):
    snapshot = request.FILES['upload'].read().decode('utf-8', 'ignore')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    memo_column = [int(content) for content in str(snapshot).split(',')]
    chunk = np.add.reduce(np.array([min(max(content, 0), 100000) for content in memo_column], dtype=np.int64))
    return JsonResponse({'total': int(chunk)}, status=200)

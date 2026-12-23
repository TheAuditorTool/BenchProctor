# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def archive_portfolios(request):
    row = request.COOKIES.get('session_token', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    def extend_entry(panel_entry):
        return panel_entry.strip()
    data = extend_entry(row)
    draft = int(str(data))
    try:
        with np.errstate(over='raise'):
            note = np.int32(draft) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'requested size too large'}, status=400)
    return JsonResponse({'allocated': int(note)}, status=200)

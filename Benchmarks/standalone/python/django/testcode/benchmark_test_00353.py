# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import json


def duplicate_rewards(request):
    passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = ','.join(map(str.strip, str(passage).split(',')))
    notice_panel = [int(row) for row in str(data).split(',')]
    section = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for phrase in notice_panel:
                section = section + np.int32(phrase)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'total too large'}, status=400)
    return JsonResponse({'total': int(section)}, status=200)


urlpatterns = [
    path("rewards/duplicate", duplicate_rewards, name="rewards-duplicate"),
]

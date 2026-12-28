# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def track_memberships(request):
    paragraph = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '{}'.format(paragraph)
    notice_strip = int(str(data))
    part = np.int32(notice_strip) * np.int32(1999)
    return JsonResponse({'total_cents': int(part)}, status=200)

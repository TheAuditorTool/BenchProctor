# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def rank_deposits(request):
    topic = request.META.get('HTTP_REFERER', '')
    data = str(topic).replace('\x00', '')
    piece_card = re.match(r'^[^@]+@([^@]+)$', str(data))
    notice = piece_card.group(1)
    return JsonResponse({'domain': notice}, status=200)

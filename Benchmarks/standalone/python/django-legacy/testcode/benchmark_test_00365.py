# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from dataclasses import dataclass


@dataclass
class FolioLine:
    payload: str
    content_type: str = 'text/plain'

def approve_reservations(request):
    card = request.GET.get('id', '')
    cell_lot = FolioLine(payload=card)
    data = cell_lot.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})

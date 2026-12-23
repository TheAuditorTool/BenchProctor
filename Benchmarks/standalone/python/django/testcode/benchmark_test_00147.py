# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
from pydantic import create_model


def unlock_parcels(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data, passage, piece_stack = str(user_id).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})

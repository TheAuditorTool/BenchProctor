# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
import json
from pydantic import create_model


def archive_wishlists(request):
    block = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = '{}'.format(block)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})

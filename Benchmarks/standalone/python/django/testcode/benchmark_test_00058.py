# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import re
import json


class AssignBookings(View):
    def post(self, request):
        section = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        tile_group = []
        for clause in str(section).split(','):
            tile_group.append(clause.strip())
        data = ','.join(tile_group)
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})

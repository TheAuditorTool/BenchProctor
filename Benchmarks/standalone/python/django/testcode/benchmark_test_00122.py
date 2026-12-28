# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import json
import functools
from pydantic import create_model


class SplitReturns(View):
    def post(self, request):
        section = json.loads(request.body or b'{}').get('payload', '')
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        snapshot_extent = functools.partial(''.join, [str(section)])
        data = snapshot_extent()
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import json
import re
from pydantic import create_model


class ApproveVendors(View):
    def post(self, request):
        panel = json.loads(request.body or b'{}').get('payload', '')
        panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
        data, quote_tile, portion = str(panel).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})

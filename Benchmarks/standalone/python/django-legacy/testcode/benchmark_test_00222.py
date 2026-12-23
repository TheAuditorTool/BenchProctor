# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import re
import json
from pydantic import create_model


class HoldSuppliers(View):
    def post(self, request):
        snapshot = json.loads(request.body or b'{}').get('payload', '')
        snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
        data = '%s' % (snapshot,)
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})

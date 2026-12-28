# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


def resolve_slip(item):
    def combine_panel():
        return item.strip()
    return combine_panel

class ReviewCollections(View):
    def post(self, request):
        detail_unit = json.loads(request.body or b'{}').get('payload', '')
        detail_unit = create_model('_RequestModel', value=(str | None, None))(value=detail_unit).value
        sheet = resolve_slip(detail_unit)
        data = sheet()
        if data not in ('ls', 'cat', 'date', 'whoami'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        subprocess.Popen('echo ' + str(data), shell=True).wait()
        return JsonResponse({"saved": True})

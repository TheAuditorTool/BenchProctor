# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import re


class TrackBatches(View):
    def post(self, request):
        portion = request.POST.get('multipart_field', '')
        data = str(portion).replace('\x00', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})

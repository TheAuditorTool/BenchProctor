# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import re


class TrackDepartments(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        data, chunk, panel_item = str(tag_value).partition('\x00')
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})

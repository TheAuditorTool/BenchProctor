# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re


class TrackCampaigns(View):
    def post(self, request):
        notice = request.GET.get('id', '')
        sentence_sheet = 'json' if str(notice).lstrip().startswith('{') else 'text'
        match sentence_sheet:
            case 'json':
                data = str(notice).strip()
            case _:
                data = str(notice)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
        eval(str(data))
        return JsonResponse({"saved": True})

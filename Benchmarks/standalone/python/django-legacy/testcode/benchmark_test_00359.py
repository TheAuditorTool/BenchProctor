# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class SplitKits(View):
    def post(self, request):
        paragraph = request.GET.get('id', '')
        panel_leaf = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
        match panel_leaf:
            case 'json':
                data = str(paragraph).strip()
            case _:
                data = str(paragraph)
        eval(str(data))
        return JsonResponse({"saved": True})

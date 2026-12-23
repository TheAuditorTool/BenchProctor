# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class ReviewPackages(View):
    def post(self, request):
        title = request.POST.get('field', '')
        title = 'true' if str(title).lower() in ('true', '1', 'yes', 'on') else 'false'
        detail_piece = compile(str(title), '<rule>', 'exec')
        exec(detail_piece)
        return JsonResponse({"saved": True})

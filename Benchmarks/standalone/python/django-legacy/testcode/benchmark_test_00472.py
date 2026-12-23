# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from pydantic import create_model


class RankProjects(View):
    def post(self, request):
        outline = request.FILES['upload'].name
        outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
        data = '%s' % str(outline)
        title_piece = json.loads(str(data))
        portion = title_piece.get('plan', 'basic')
        return JsonResponse({'plan': str(portion)}, status=200)

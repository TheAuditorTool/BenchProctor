# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class CreateInstallments(View):
    def post(self, request):
        quote = request.META.get('HTTP_USER_AGENT', '')
        data = f'{quote!s}'
        try:
            data = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid integer'}, status=400)
        passage_lot = int(data)
        title = min(passage_lot + 1, 2147483647)
        return JsonResponse({'allocated': title}, status=200)

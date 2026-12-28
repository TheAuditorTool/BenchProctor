# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class SuspendPeriods(View):
    def post(self, request):
        topic = request.META.get('HTTP_ACCEPT', '')
        data = str(topic).replace('\x00', '')
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        sample_column = compile(str(data), '<rule>', 'exec')
        exec(sample_column)
        return JsonResponse({"saved": True})

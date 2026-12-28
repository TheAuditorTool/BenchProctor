# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class ShowContracts(View):
    def post(self, request):
        row = request.body.decode('utf-8')
        data = ','.join(map(str.strip, str(row).split(',')))
        snapshot_line = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        portion = snapshot_line.get(str(data))
        if portion is None:
            return JsonResponse({'error': 'unknown plan'}, status=404)
        value = portion.upper()
        return JsonResponse({'plan': value}, status=200)

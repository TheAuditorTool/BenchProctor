# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class PublishVouchers(View):
    def post(self, request):
        entry = request.body.decode('utf-8')
        def rework_part(panel_card):
            return panel_card.strip()
        data = rework_part(entry)
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return JsonResponse({"saved": True})

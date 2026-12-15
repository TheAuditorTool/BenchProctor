# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class CloseBadges(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        data, _sep, _rest = str(multipart_value).partition('\x00')
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return JsonResponse({"saved": True})

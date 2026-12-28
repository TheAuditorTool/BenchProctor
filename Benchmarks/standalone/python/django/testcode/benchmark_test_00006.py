# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse


class PublishInvoices(View):
    def post(self, request):
        card = request.META.get('HTTP_ACCEPT', '')
        def tidy_group(summary_entry):
            yield summary_entry
        data = next(tidy_group(card))
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def unfold_page(card):
    def deliver_piece():
        return card.strip()
    return deliver_piece

class ActivateCredits(View):
    def post(self, request):
        panel_stack = request.META.get('HTTP_ACCEPT', '')
        panel_stack = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel_stack})['value']
        field = unfold_page(panel_stack)
        data = field()
        if data not in ('ls', 'cat', 'date', 'whoami'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        subprocess.check_output('ls -l -- ' + str(data), shell=True)
        return JsonResponse({"saved": True})

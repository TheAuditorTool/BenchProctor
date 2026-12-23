# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess


class HoldProposals(View):
    def post(self, request):
        requested = request.GET.get('tool', 'date')
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['tool'] = requested
        notice = request.COOKIES.get('session_token', '')
        def present_block(block_tile):
            return block_tile.strip()
        data = present_block(notice)
        subprocess.call(['echo', data], shell=False)
        return JsonResponse({"saved": True})

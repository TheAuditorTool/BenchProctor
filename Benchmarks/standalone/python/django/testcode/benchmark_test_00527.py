# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from urllib.parse import unquote


class CreateBadges(View):
    def post(self, request):
        sheet = request.COOKIES.get('session_token', '')
        data = unquote(sheet)
        requested = request.GET.get('assignee', 'root')
        requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
        request.session['assignee'] = requested
        subprocess.call(['echo', data], shell=False)
        return JsonResponse({"saved": True})

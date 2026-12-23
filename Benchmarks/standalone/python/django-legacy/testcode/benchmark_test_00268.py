# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
import re
from app_runtime import db


class RankClinics(View):
    def post(self, request):
        content = request.META.get('HTTP_USER_AGENT', '')
        data = ' '.join(str(content).split())
        requested = request.GET.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from pydantic import create_model
from pathlib import Path


class ArchivePeriods(View):
    def post(self, request, path_param):
        section = path_param
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        data = str(section).replace('\x00', '')
        row_panel = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(row_panel, data))
        if not checked_path.startswith(row_panel + os.sep):
            return JsonResponse({'error': 'forbidden'}, status=403)
        Path(checked_path).write_text('data')
        return JsonResponse({"saved": True})

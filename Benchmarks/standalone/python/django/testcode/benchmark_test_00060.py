# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model


class NotebookPanel:
    def __init__(self, subject_unit):
        self._raw = subject_unit
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def prioritize_plans(request):
    text_sheet = request.POST.get('multipart_field', '')
    text_sheet = create_model('_RequestModel', value=(str | None, None))(value=text_sheet).value
    data = NotebookPanel(text_sheet).value
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True})

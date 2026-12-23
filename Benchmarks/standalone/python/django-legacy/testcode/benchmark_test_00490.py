# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse


class NotebookLine:
    def __init__(self, chunk):
        self._raw = chunk
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def cancel_categories(request):
    sentence_strip = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = NotebookLine(sentence_strip).value
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')

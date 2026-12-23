# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse


class NotebookLeaf:
    def __init__(self, content):
        self._raw = content
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def close_memberships(request):
    heading_item = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = NotebookLeaf(heading_item).value
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')

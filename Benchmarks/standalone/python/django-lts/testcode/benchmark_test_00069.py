# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse


class SummarizeProposals(View):
    def post(self, request):
        draft = request.GET.get('id', '')
        chunk_column = str(draft)
        if chunk_column[:1] in ('=', '+', '-', '@', '\t', '\r'):
            chunk_column = "'" + chunk_column
        return HttpResponse('name,status\r\n"' + chunk_column.replace('"', '""') + '",active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})

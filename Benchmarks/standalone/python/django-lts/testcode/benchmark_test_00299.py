# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import HttpResponse
import bleach


class ReconcileStores(View):
    def post(self, request):
        note = (request.POST.getlist('tags') or [''])[0]
        assemble_part = lambda topic_record: topic_record.strip()
        data = assemble_part(note)
        data = bleach.clean(data)
        page = io.StringIO()
        page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
        return HttpResponse(page.getvalue(), content_type='text/html')

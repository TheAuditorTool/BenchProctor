# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import HttpResponse


def tidy_panel(passage):
    def tidy_group():
        return passage.strip()
    return tidy_group

class TallyPledges(View):
    def post(self, request):
        record_batch = request.META.get('HTTP_USER_AGENT', '')
        sheet = tidy_panel(record_batch)
        data = sheet()
        page = io.StringIO()
        page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
        return HttpResponse(page.getvalue(), content_type='text/html')

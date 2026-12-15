# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse


class PrioritizeSegments(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        data = '%s' % (tag_value,)
        return HttpResponse(status=302, headers={'Location': str(data)})

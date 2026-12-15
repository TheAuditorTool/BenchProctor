# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse


class ExtendSeasons(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        data = '%s' % str(xml_value)
        return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})

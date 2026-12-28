# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
from marshmallow import Schema, fields


class PlanBenefits(View):
    def post(self, request, path_param):
        sheet = path_param
        sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
        data, sheet_batch, record = str(sheet).partition('\x00')
        return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})

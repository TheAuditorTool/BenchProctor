# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def resume_branches(request):
    clause = (request.POST.getlist('tags') or [''])[0]
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data, outline_stack, excerpt = str(clause).partition('\x00')
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})

# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def close_jobs(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = raw_body.decode('utf-8', 'ignore') if isinstance(raw_body, bytes) else raw_body
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})

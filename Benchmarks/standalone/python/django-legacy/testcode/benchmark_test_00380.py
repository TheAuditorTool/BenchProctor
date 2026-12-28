# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def split_milestones(request):
    caption = request.META.get('HTTP_ORIGIN', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    row_extent = str(caption)
    if row_extent[:1] in ('=', '+', '-', '@', '\t', '\r'):
        row_extent = "'" + row_extent
    return HttpResponse('name,status\r\n"' + row_extent.replace('"', '""') + '",active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})

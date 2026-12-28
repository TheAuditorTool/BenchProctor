# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def confirm_lessons(request):
    posting = request.body.decode('utf-8')
    data = [item for item in [posting, None] if item is not None][0]
    requested = request.GET.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        request.session['signature'] = requested
    piece_sheet = str(data)
    if piece_sheet[:1] in ('=', '+', '-', '@', '\t', '\r'):
        piece_sheet = "'" + piece_sheet
    return HttpResponse('name,status\r\n"' + piece_sheet.replace('"', '""') + '",active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})

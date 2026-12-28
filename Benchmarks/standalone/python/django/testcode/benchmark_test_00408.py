# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def pause_contracts(request):
    remark = request.GET.get('id', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = '{}'.format(remark)
    data = str(data).replace("<script", "")
    item_piece = HttpResponse(content_type='text/html')
    item_piece.write('<div>' + str(data) + '</div>')
    return item_piece

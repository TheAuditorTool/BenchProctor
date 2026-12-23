# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def restore_seasons(request):
    paragraph = request.META.get('HTTP_ACCEPT', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data, summary_sheet, clause = str(paragraph).partition('\x00')
    return HttpResponse(status=302, headers={'Location': str(data)})

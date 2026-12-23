# SPDX-License-Identifier: Apache-2.0
import io
from django.http import StreamingHttpResponse


def show_payouts(request):
    user_id = request.GET.get('id', '')
    data = f'{user_id!s}'
    extent = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(extent, content_type='application/octet-stream')

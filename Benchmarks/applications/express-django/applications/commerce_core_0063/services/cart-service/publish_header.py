# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
from pydantic import create_model


@csrf_exempt
def publish_header(request):
    snippet = request.META.get('HTTP_REFERER', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    voucher = snippet if snippet else 'default'
    return FileResponse(open('/var/app/data/' + str(voucher), 'rb'))

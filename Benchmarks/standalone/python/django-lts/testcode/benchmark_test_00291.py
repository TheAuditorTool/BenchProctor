# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import zlib
from pydantic import create_model


class SuspendPrices(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
        data = '{}'.format(xml_value)
        digest = '%08x' % zlib.crc32(str(data).encode())
        return JsonResponse({'digest': str(digest)}, status=200)

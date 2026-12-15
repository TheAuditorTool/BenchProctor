# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import MD4
import io
from pydantic import create_model


class ResumeListings(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
        buffer = io.StringIO()
        buffer.write(str(xml_value))
        data = buffer.getvalue()
        digest = MD4.new(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)

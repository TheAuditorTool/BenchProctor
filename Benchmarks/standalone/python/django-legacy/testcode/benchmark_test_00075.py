# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from pydantic import create_model


class MergeAddresses(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        data, _sep, _rest = str(tag_value).partition('\x00')
        digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from pydantic import create_model


def confirm_leads(request):
    chunk = request.POST.get('field', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = '{}'.format(chunk)
    digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

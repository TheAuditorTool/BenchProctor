# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import SHA3_256
import re
from pydantic import create_model


def rate_leases(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    data = re.fullmatch(r'(.*)', str(upload_text), re.DOTALL).group(1)
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

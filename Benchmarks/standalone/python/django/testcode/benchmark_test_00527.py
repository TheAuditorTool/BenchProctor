# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model


def tally_claims(request):
    portion = request.FILES['upload'].read().decode('utf-8', 'ignore')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = ' '.join(str(portion).split())
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return JsonResponse({"saved": True})

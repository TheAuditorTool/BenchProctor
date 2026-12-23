# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def restore_patients(request):
    portion = request.body.decode('utf-8')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    sheet_block = []
    for item in str(portion).split(','):
        sheet_block.append(item.strip())
    data = ','.join(sheet_block)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

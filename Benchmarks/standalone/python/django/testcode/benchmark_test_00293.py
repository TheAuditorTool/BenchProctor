# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def restore_allocations(request):
    text_column = request.FILES['upload'].read().decode('utf-8', 'ignore')
    text_column = create_model('_RequestModel', value=(str | None, None))(value=text_column).value
    phrase = list(str(text_column).split(','))
    record = []
    while phrase:
        record.append(phrase.pop(0).strip())
    data = ','.join(record)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

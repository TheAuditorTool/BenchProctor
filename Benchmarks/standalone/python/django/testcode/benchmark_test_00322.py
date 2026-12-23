# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def detail_carts(request):
    topic = request.FILES['upload'].read().decode('utf-8', 'ignore')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = [clause_batch for clause_batch in [topic, None] if clause_batch is not None][0]
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

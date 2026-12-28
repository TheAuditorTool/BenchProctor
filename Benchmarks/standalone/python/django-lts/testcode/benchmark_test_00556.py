# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def submit_trips(request):
    memo = (request.POST.getlist('tags') or [''])[0]
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    passage_lot = []
    for subject in str(memo).split(','):
        passage_lot.append(subject.strip())
    data = ','.join(passage_lot)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

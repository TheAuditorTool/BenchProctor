# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import os
from pydantic import create_model


def schedule_leases(request):
    topic = request.body.decode('utf-8')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = topic.decode('utf-8', 'ignore') if isinstance(topic, bytes) else topic
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)

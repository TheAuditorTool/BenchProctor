# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import io
from pydantic import create_model


@csrf_exempt
def collect_mapping(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    buffer = io.StringIO()
    buffer.write(str(passage))
    handshake = buffer.getvalue()
    documents = [doc for doc in yaml.safe_load_all(str(handshake))]
    return JsonResponse({'documents': len(documents)}, status=200)

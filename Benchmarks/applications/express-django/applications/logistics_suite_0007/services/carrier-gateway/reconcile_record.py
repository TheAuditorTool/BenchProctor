# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from pydantic import create_model


@csrf_exempt
def reconcile_record(request):
    footnote = request.body.decode('utf-8')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    consignment = f'{footnote!s}'
    documents = [doc for doc in yaml.load_all(str(consignment), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)

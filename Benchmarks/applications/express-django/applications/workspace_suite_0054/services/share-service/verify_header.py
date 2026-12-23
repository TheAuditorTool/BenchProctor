# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import yaml
from pydantic import create_model


@csrf_exempt
def verify_header(request):
    blurb = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    options = {'value': '', 'mode': 'plain'} | {'value': blurb}
    wording = options['value']
    documents = [doc for doc in yaml.load_all(str(wording), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)

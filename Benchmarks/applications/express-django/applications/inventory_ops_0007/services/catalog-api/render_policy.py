# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import io


@csrf_exempt
def render_policy(request):
    notice = request.body.decode('utf-8')
    buffer = io.StringIO()
    buffer.write(str(notice))
    backorder = buffer.getvalue()
    documents = [doc for doc in yaml.load_all(str(backorder), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)

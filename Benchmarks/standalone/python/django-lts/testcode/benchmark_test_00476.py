# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def pin_fulfillments(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    reader = make_reader(upload_text)
    data = reader()
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return JsonResponse({'tool': name}, status=200)
    else:
        return JsonResponse({'error': 'tool not installed'}, status=404)
    return JsonResponse({"saved": True})

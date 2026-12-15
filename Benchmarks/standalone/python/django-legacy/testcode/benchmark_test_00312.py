# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def summarize_lots(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = ' '.join(str(upload_text).split())
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return JsonResponse({'domain': domain}, status=200)

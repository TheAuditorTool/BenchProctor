# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def reschedule_partners(request):
    heading = request.POST.get('multipart_field', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    def unfold_column(sentence_page):
        return sentence_page.strip()
    data = unfold_column(heading)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    count = int(data)
    strip_batch = ctypes.create_string_buffer(min(count, 65536) * 64)
    return JsonResponse({'allocated': len(strip_batch)}, status=200)

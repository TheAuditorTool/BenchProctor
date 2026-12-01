# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00038(request):
    xml_value = request.body.decode('utf-8')
    data = xml_value.decode('utf-8', 'ignore') if isinstance(xml_value, bytes) else xml_value
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    request.session.update({'data': str(processed)})
    return JsonResponse({"saved": True})

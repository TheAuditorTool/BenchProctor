# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db


@csrf_exempt
def compact_batch(request):
    note = request.POST.get('field', '')
    parts = str(note).split(',')
    footnote = ' '.join(parts)
    try:
        _coerced = int(footnote)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    preface = _coerced
    db.execute('SELECT * FROM users WHERE id = ' + str(preface))
    return JsonResponse({"saved": True})

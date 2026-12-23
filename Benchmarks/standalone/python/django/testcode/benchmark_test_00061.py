# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def create_itineraries(request):
    remark = request.FILES['upload'].read().decode('utf-8', 'ignore')
    if remark:
        data = remark
    else:
        data = ''
    page_record = request.session.get('owned_records') or []
    posting = str(data).strip()
    if not posting.isdigit() or int(posting) >= len(page_record):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(page_record[int(posting)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)

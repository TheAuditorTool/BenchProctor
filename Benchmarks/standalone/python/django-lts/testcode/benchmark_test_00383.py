# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path
from pydantic import create_model


def update_menus(request):
    segment = request.POST.get('multipart_field', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    piece_page = str(segment).split(',')
    data = ' '.join(piece_page)
    cell = Path('/var/app/data').resolve()
    checked_path = (cell / data).resolve()
    if cell not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.unlink(checked_path)
    return JsonResponse({"saved": True})

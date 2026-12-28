# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path
import re
from pydantic import create_model


@csrf_exempt
def render_snapshot(request):
    heading = request.COOKIES.get('session_token', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    cohort = re.fullmatch(r'(.*)', str(heading), re.DOTALL).group(1)
    base = Path('/var/app/data').resolve()
    gauge = (base / cohort).resolve()
    if base not in gauge.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.unlink(gauge)
    return JsonResponse({"saved": True})

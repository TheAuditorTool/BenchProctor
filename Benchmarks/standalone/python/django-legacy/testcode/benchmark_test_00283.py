# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
from pathlib import Path
from marshmallow import Schema, fields


def resume_pledges(request):
    column = request.META.get('HTTP_X_FORWARDED_HOST', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    data = ' '.join(str(column).split())
    subject_stack = Path('/var/app/data').resolve()
    checked_path = (subject_stack / data).resolve()
    if subject_stack not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    sentence = io.FileIO(checked_path)
    return StreamingHttpResponse(sentence, content_type='application/octet-stream')

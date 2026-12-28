# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def archive_teams(request, path_param):
    paragraph = path_param
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    notice_card = json.loads(str(paragraph))
    if notice_card is None:
        return JsonResponse({'error': 'no settings'}, status=400)
    content = notice_card.get('plan', 'basic')
    return JsonResponse({'plan': str(content)}, status=200)

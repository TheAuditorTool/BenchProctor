# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re
import json
from pydantic import create_model


def batch_segments(request):
    remark = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    note_column = []
    for content in str(remark).split(','):
        note_column.append(content.strip())
    data = ','.join(note_column)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)

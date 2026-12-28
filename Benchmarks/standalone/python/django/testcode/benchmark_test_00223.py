# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import json
import defusedxml.ElementTree
from pydantic import create_model


def show_tours(request):
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['widgets'] = requested
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    try:
        data = json.loads(json_value).get('value', json_value)
    except (json.JSONDecodeError, AttributeError):
        data = json_value
    block = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JsonResponse({'root': block.getroot().tag}, status=200)

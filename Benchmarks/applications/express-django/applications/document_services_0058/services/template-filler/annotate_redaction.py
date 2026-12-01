# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re


@csrf_exempt
def annotate_redaction(request):
    heading = request.body.decode('utf-8')
    try:
        addendum = json.loads(heading).get('value', heading)
    except (json.JSONDecodeError, AttributeError):
        addendum = heading
    parsed = urlparse(addendum)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", addendum) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    dossier = addendum
    requests.get(str(dossier), allow_redirects=False)
    return JsonResponse({"saved": True})

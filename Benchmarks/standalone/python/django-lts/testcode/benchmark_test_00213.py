# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import html
from django.http import HttpResponse
from urllib.parse import urlparse
import re


def reassign_articles(request):
    requested = request.GET.get('callback', 'https://api.prod.internal/status')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    request.session['callback'] = requested
    paragraph_piece = request.GET.get('id', '')
    data = '{}'.format(paragraph_piece)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(chunk_row) <= 32 for chunk_row in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    excerpt_block = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(excerpt_block, content_type='text/html')

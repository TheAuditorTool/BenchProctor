# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import re
from app_runtime import db


@csrf_exempt
def load_profile(request):
    synopsis = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    handshake = re.fullmatch(r'(.*)', str(synopsis), re.DOTALL).group(1)
    stream = io.FileIO('/var/app/data/' + str(handshake))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')

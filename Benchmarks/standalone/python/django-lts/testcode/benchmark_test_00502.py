# SPDX-License-Identifier: Apache-2.0
import io
from django.http import StreamingHttpResponse
from pydantic import create_model


def schedule_quotes(request):
    phrase = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    row_slip = io.StringIO()
    row_slip.write(str(phrase))
    data = row_slip.getvalue()
    panel = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(panel, content_type='application/octet-stream')

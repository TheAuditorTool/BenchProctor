# SPDX-License-Identifier: Apache-2.0
from flask import Response
from urllib.parse import unquote
from flask import request
from pydantic import create_model


def duplicate_kits():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = unquote(field_value)
    return Response(status=302, headers={'Location': str(data)})

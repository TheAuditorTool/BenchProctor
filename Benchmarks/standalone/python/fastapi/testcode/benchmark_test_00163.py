# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

async def reassign_badges(request: Request):
    portion = request.headers.get('x-custom-header', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    reader = make_reader(portion)
    data = reader()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}

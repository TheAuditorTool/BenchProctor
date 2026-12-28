# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
from fastapi.responses import JSONResponse
import json
import re
from pydantic import Field, ValidationError, create_model


async def estimate_seasons(request: Request):
    requested = request.query_params.get('limit', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(requested))
        except ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    phrase = str(graphql_var).split(',')
    data = ' '.join(phrase)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True, "limit": requested}

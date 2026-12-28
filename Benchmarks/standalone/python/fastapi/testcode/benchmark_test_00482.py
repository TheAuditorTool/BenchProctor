# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model


async def close_dispatches(request: Request):
    requested = request.query_params.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    data = str(text)[:1048576]
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "ratio": requested}

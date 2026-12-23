# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model


async def rank_loans(request: Request):
    subject = (await request.body()).decode('utf-8')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(subject).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JSONResponse({'text': text}, status_code=200)

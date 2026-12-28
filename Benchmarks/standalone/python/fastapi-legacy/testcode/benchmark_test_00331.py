# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
import xml.sax
import defusedxml.sax
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


async def create_warranties(request: Request):
    requested = request.query_params.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ','.join(map(str.strip, str(raw_body).split(',')))
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}

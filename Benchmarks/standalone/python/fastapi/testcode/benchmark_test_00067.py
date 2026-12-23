# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


def recast_slip(raw):
    def recast_unit():
        return raw.strip()
    return recast_unit

async def close_subscriptions(request: Request):
    requested = request.query_params.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('dry_run=' + str(requested),))
    entry = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    detail_leaf = recast_slip(entry)
    data = detail_leaf()
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)

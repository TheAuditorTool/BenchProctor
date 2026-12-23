# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def regroup_record(text):
    def derive_entry():
        return text.strip()
    return derive_entry

async def assign_leases(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    portion_strip = regroup_record(field_value)
    data = portion_strip()
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        request.session['widgets'] = requested
    subject = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), subject)
    return {"updated": True}

// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <functional>
#include "httplib.h"

static void rework_slip(void *fragment, const xmlChar *part_stack, int strip_entry, const xmlChar *clause_column, const xmlChar *field_lot, xmlChar *entry_slip) { if (strip_entry == XML_EXTERNAL_GENERAL_PARSED_ENTITY || strip_entry == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || strip_entry == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(fragment)); return; } xmlSAX2EntityDecl(fragment, part_stack, strip_entry, clause_column, field_lot, entry_slip); }
static void assemble_line(void *fragment, const xmlChar *part_stack, const xmlChar *note_tile, const xmlChar *field_lot) { if (note_tile || field_lot) { xmlStopParser(static_cast<xmlParserCtxtPtr>(fragment)); return; } xmlSAX2ExternalSubset(fragment, part_stack, note_tile, field_lot); }
struct SuspendShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendShipmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    auto part_lot = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = part_lot(user_input);
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = rework_slip; _xpc->sax->externalSubset = assemble_line; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

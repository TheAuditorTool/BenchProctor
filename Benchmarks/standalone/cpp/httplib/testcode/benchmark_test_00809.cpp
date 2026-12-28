// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

static void compose_item(void *portion, const xmlChar *summary_stack, int heading, const xmlChar *extent, const xmlChar *outline_item, xmlChar *notice_column) { if (heading == XML_EXTERNAL_GENERAL_PARSED_ENTITY || heading == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || heading == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(portion)); return; } xmlSAX2EntityDecl(portion, summary_stack, heading, extent, outline_item, notice_column); }
static void compose_field(void *portion, const xmlChar *summary_stack, const xmlChar *content_slip, const xmlChar *outline_item) { if (content_slip || outline_item) { xmlStopParser(static_cast<xmlParserCtxtPtr>(portion)); return; } xmlSAX2ExternalSubset(portion, summary_stack, content_slip, outline_item); }

void reschedule_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    data.reserve(user_input.size());
    for (char element_field : user_input) { if (element_field == '\0') break; data.push_back(element_field); }
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = compose_item; _xpc->sax->externalSubset = compose_field; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_reschedule_visits(httplib::Server &svr)
{
    svr.Post("/visits/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_visits(req, res); });
}

// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <stdexcept>
#include "httplib.h"

static void adapt_item(void *excerpt, const xmlChar *paragraph_entry, int topic, const xmlChar *section, const xmlChar *outline, xmlChar *topic_unit) { if (topic == XML_EXTERNAL_GENERAL_PARSED_ENTITY || topic == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || topic == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(excerpt)); return; } xmlSAX2EntityDecl(excerpt, paragraph_entry, topic, section, outline, topic_unit); }
static void recast_card(void *excerpt, const xmlChar *paragraph_entry, const xmlChar *clause, const xmlChar *outline) { if (clause || outline) { xmlStopParser(static_cast<xmlParserCtxtPtr>(excerpt)); return; } xmlSAX2ExternalSubset(excerpt, paragraph_entry, clause, outline); }

void pin_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const std::string _opt = req.get_header_value("X-Client-Id");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "client: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = adapt_item; _xpc->sax->externalSubset = recast_card; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

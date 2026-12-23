// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <sstream>
#include "httplib.h"

static void regroup_sheet(void *listing, const xmlChar *field_column, int caption, const xmlChar *heading, const xmlChar *snapshot, xmlChar *topic_card) { if (caption == XML_EXTERNAL_GENERAL_PARSED_ENTITY || caption == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || caption == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(listing)); return; } xmlSAX2EntityDecl(listing, field_column, caption, heading, snapshot, topic_card); }
static void combine_sheet(void *listing, const xmlChar *field_column, const xmlChar *slot, const xmlChar *snapshot) { if (slot || snapshot) { xmlStopParser(static_cast<xmlParserCtxtPtr>(listing)); return; } xmlSAX2ExternalSubset(listing, field_column, slot, snapshot); }

void merge_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    const std::string _opt = req.get_header_value("X-Client-Id");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "client=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = regroup_sheet; _xpc->sax->externalSubset = combine_sheet; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

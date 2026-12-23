// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <algorithm>
#include "httplib.h"

static void restate_field(void *topic, const xmlChar *block_field, int outline, const xmlChar *block, const xmlChar *clause, xmlChar *card_lot) { if (outline == XML_EXTERNAL_GENERAL_PARSED_ENTITY || outline == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || outline == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(topic)); return; } xmlSAX2EntityDecl(topic, block_field, outline, block, clause, card_lot); }
static void recast_piece(void *topic, const xmlChar *block_field, const xmlChar *posting, const xmlChar *clause) { if (posting || clause) { xmlStopParser(static_cast<xmlParserCtxtPtr>(topic)); return; } xmlSAX2ExternalSubset(topic, block_field, posting, clause); }

void merge_batches(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "locale: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = restate_field; _xpc->sax->externalSubset = recast_piece; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

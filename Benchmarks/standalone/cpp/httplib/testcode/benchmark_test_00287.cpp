// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

static void restate_field(void *portion, const xmlChar *fragment_lot, int field, const xmlChar *column_unit, const xmlChar *piece_lot, xmlChar *paragraph_panel) { if (field == XML_EXTERNAL_GENERAL_PARSED_ENTITY || field == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || field == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(portion)); return; } xmlSAX2EntityDecl(portion, fragment_lot, field, column_unit, piece_lot, paragraph_panel); }
static void compose_row(void *portion, const xmlChar *fragment_lot, const xmlChar *remark_part, const xmlChar *piece_lot) { if (remark_part || piece_lot) { xmlStopParser(static_cast<xmlParserCtxtPtr>(portion)); return; } xmlSAX2ExternalSubset(portion, fragment_lot, remark_part, piece_lot); }

void resume_tours(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "locale=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.body;
    std::string::size_type snapshot_line = user_input.size();
    while (snapshot_line > 0 && (user_input[snapshot_line - 1] == ' ' || user_input[snapshot_line - 1] == '\t')) --snapshot_line;
    std::string data = user_input.substr(0, snapshot_line);
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = restate_field; _xpc->sax->externalSubset = compose_row; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

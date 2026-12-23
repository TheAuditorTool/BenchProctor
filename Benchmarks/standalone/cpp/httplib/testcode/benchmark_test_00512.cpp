// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

static void recast_page(void *block, const xmlChar *row_group, int excerpt, const xmlChar *posting, const xmlChar *topic, xmlChar *outline_batch) { if (excerpt == XML_EXTERNAL_GENERAL_PARSED_ENTITY || excerpt == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || excerpt == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(block)); return; } xmlSAX2EntityDecl(block, row_group, excerpt, posting, topic, outline_batch); }
static void recast_line(void *block, const xmlChar *row_group, const xmlChar *outline, const xmlChar *topic) { if (outline || topic) { xmlStopParser(static_cast<xmlParserCtxtPtr>(block)); return; } xmlSAX2ExternalSubset(block, row_group, outline, topic); }
struct LogbookPiece { std::string clause; };

void schedule_expenses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    LogbookPiece section{user_input};
    std::string data = section.clause;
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
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = recast_page; _xpc->sax->externalSubset = recast_line; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_schedule_expenses(httplib::Server &svr)
{
    svr.Post("/expenses/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_expenses(req, res); });
}

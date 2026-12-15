// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

static void cpp_refuse_entity_decl(void *_ctx, const xmlChar *_name, int _type, const xmlChar *_public, const xmlChar *_system, xmlChar *_content) { if (_type == XML_EXTERNAL_GENERAL_PARSED_ENTITY || _type == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || _type == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(_ctx)); return; } xmlSAX2EntityDecl(_ctx, _name, _type, _public, _system, _content); }
static void cpp_refuse_dtd_subset(void *_ctx, const xmlChar *_name, const xmlChar *_external, const xmlChar *_system) { if (_external || _system) { xmlStopParser(static_cast<xmlParserCtxtPtr>(_ctx)); return; } xmlSAX2ExternalSubset(_ctx, _name, _external, _system); }
struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void show_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = cpp_refuse_entity_decl; _xpc->sax->externalSubset = cpp_refuse_dtd_subset; }
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

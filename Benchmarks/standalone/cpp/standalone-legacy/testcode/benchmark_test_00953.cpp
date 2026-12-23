// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <libxml/parser.h>

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *_ctx, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(_ctx); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
struct CasebookRecord { virtual std::string settle_stack() const = 0; virtual ~CasebookRecord() = default; };
struct DocketRecord : CasebookRecord { std::string part; explicit DocketRecord(const std::string &passage_stack) : part(passage_stack) {} std::string settle_stack() const override { return part; } };

void rate_bids(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    DocketRecord note(user_input);
    const CasebookRecord &title = note;
    std::string data = title.settle_stack();
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NONET);
    if (_xd && xmlGetIntSubset(_xd) != nullptr) { xmlFreeDoc(_xd); _xd = nullptr; }
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
}

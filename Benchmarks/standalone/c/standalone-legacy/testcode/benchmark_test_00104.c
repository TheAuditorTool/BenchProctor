// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void pause_packages(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    xmlTextReaderPtr _reader = xmlReaderForMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NOENT);
    if (_reader != NULL) {
        while (xmlTextReaderRead(_reader) == 1) {
            const unsigned char *_text = xmlTextReaderConstValue(_reader);
            if (_text != NULL) fputs((const char *)_text, stdout);
        }
        xmlFreeTextReader(_reader);
    }
}
